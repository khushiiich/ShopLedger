'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const inventory = require('../lib/inventory');
const orders = require('../lib/orders');

function product(stock, reserved) {
  return { id: 1, name: 'Test product', stock: stock, reserved: reserved };
}

function item(id, qty) {
  return { id: id, qty: qty };
}

test('FIXED BEHAVIOUR: inventory.check accepts quantity 1 when sellable stock is 1', () => {
  const products = [product(1, 0)];

  assert.deepEqual(inventory.check(products, [item(1, 1)]), { ok: true });
});

test('CURRENT BEHAVIOUR: inventory.check rejects quantity 2 when sellable stock is 1', () => {
  const products = [product(1, 0)];

  assert.deepEqual(inventory.check(products, [item(1, 2)]), {
    ok: false,
    msg: 'Test product is out of stock (1 sellable available)'
  });
});

test('CURRENT BEHAVIOUR: inventory.check accepts requested quantity 0 when stock is available', () => {
  const products = [product(4, 0)];

  assert.deepEqual(inventory.check(products, [item(1, 0)]), { ok: true });
});

test('FIXED BEHAVIOUR: stock 4 with reserved 3 allows sale of the remaining unit', () => {
  const products = [product(4, 3)];

  assert.equal(inventory.getSellableStock(products[0]), 1);
  assert.equal(inventory.check(products, [item(1, 1)]).ok, true);
});

test('FIXED BEHAVIOUR: cancelling a pending order restores route-shaped line item stock', () => {
  const testProduct = {
    id: 7,
    sku: 'TEST-007',
    name: 'Test product',
    hsn: '1006',
    price: 100,
    stock: 4,
    reserved: 1
  };
  // Matches the line item object routes/orders.js builds for orders.
  const lineItems = [{
    id: testProduct.id,
    sku: testProduct.sku,
    name: testProduct.name,
    hsn: testProduct.hsn,
    price: testProduct.price,
    qty: 1
  }];
  const db = {
    products: [testProduct],
    orders: [{
      id: 9001,
      status: 'pending',
      paymentMode: 'cash',
      items: lineItems,
      total: 100
    }]
  };

  const beforeOrder = { stock: testProduct.stock, reserved: testProduct.reserved };
  assert.deepEqual(inventory.check(db.products, lineItems), { ok: true });

  inventory.reserve(db.products, lineItems);
  const afterReserve = { stock: testProduct.stock, reserved: testProduct.reserved };

  const result = orders.cancel(db, 9001, 'Characterization test');
  const afterCancel = { stock: testProduct.stock, reserved: testProduct.reserved };

  assert.equal(result.ok, true);
  assert.equal(result.order.status, 'cancelled');
  assert.deepEqual(result.order.items, [{
    id: 7,
    sku: 'TEST-007',
    name: 'Test product',
    hsn: '1006',
    price: 100,
    qty: 1
  }]);
  assert.deepEqual({ beforeOrder, afterReserve, afterCancel }, {
    beforeOrder: { stock: 4, reserved: 1 },
    afterReserve: { stock: 3, reserved: 1 },
    afterCancel: { stock: 4, reserved: 1 }
  });
});

test('REGRESSION: inventory.check accepts quantity exactly equal to sellable stock', () => {
  const products = [product(3, 1)];

  assert.equal(inventory.getSellableStock(products[0]), 2);
  assert.deepEqual(inventory.check(products, [item(1, 2)]), { ok: true });
});

test('REGRESSION: inventory.check rejects quantity greater than sellable stock', () => {
  const products = [product(3, 1)];

  assert.equal(inventory.getSellableStock(products[0]), 2);
  assert.equal(inventory.check(products, [item(1, 3)]).ok, false);
});

test('REGRESSION: cancellation restores stock once and preserves reserved stock', () => {
  const testProduct = {
    id: 7,
    sku: 'TEST-007',
    name: 'Test product',
    hsn: '1006',
    price: 100,
    stock: 4,
    reserved: 1
  };
  const lineItems = [{
    id: testProduct.id,
    sku: testProduct.sku,
    name: testProduct.name,
    hsn: testProduct.hsn,
    price: testProduct.price,
    qty: 1
  }];
  const db = {
    products: [testProduct],
    orders: [{
      id: 9002,
      status: 'pending',
      paymentMode: 'cash',
      items: lineItems,
      total: 100
    }]
  };

  const beforeReservation = { stock: testProduct.stock, reserved: testProduct.reserved };
  assert.deepEqual(inventory.check(db.products, lineItems), { ok: true });

  inventory.reserve(db.products, lineItems);
  const afterReservation = { stock: testProduct.stock, reserved: testProduct.reserved };

  const firstCancel = orders.cancel(db, 9002, 'Regression test');
  const afterFirstCancel = { stock: testProduct.stock, reserved: testProduct.reserved };
  const secondCancel = orders.cancel(db, 9002, 'Repeated cancellation');
  const afterSecondCancel = { stock: testProduct.stock, reserved: testProduct.reserved };

  assert.equal(firstCancel.ok, true);
  assert.equal(secondCancel.ok, false);
  assert.deepEqual({
    beforeReservation,
    afterReservation,
    afterFirstCancel,
    afterSecondCancel
  }, {
    beforeReservation: { stock: 4, reserved: 1 },
    afterReservation: { stock: 3, reserved: 1 },
    afterFirstCancel: { stock: 4, reserved: 1 },
    afterSecondCancel: { stock: 4, reserved: 1 }
  });
});
