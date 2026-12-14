'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const pricing = require('../lib/pricing');
const invoice = require('../lib/invoice');

// Inline snapshots of the relevant legacy order inputs. These tests never
// access the JSON store; the IDs identify the workshop examples only.
function line(id, name, sku, hsn, price, qty) {
  return { id, name, sku, hsn, price, qty };
}

const cases = [
  {
    id: 1001,
    coupon: '',
    recorded: { subtotal: 610, discount: 0, tax: 66.9, total: 676.9 },
    items: [
      line(8, 'Assam CTC Masala Chai 250g', 'BEV-001', '0902', 140, 2),
      line(2, 'Unpolished Toor Dal 1kg', 'GRN-002', '0713', 165, 2)
    ],
    checkout: { subtotal: 610, discount: 0, tax: 66.9, cgst: 33.45, sgst: 33.45, total: 676.9, rates: [18, 5], lineTaxes: [50.4, 16.5] },
    invoice: { subtotal: 610, discount: 0, tax: 66.9, cgst: 33.45, sgst: 33.45, total: 676.9, rates: [18, 5], lineTaxes: [50.4, 16.5] }
  },
  {
    id: 1002,
    coupon: 'SAVE10',
    recorded: { subtotal: 1020, discount: 102, tax: 45.9, total: 963.9 },
    items: [
      line(1, 'Indrayani Basmati Rice 5kg', 'GRN-001', '1006', 640, 1),
      line(4, 'Cold-Pressed Sunflower Oil 1L', 'OIL-001', '1512', 190, 2)
    ],
    checkout: { subtotal: 1020, discount: 102, tax: 45.9, cgst: 22.95, sgst: 22.95, total: 963.9, rates: [5, 5], lineTaxes: [28.8, 17.1] },
    invoice: { subtotal: 1020, discount: 102, tax: 45.9, cgst: 22.95, sgst: 22.95, total: 963.9, rates: [5, 5], lineTaxes: [28.8, 17.1] }
  },
  {
    id: 1004,
    coupon: 'SAVE10',
    recorded: { subtotal: 2240, discount: 150, tax: 104.5, total: 2194.5 },
    items: [line(5, 'Cold-Pressed Groundnut Oil 5L', 'OIL-002', '1508', 1120, 2)],
    checkout: { subtotal: 2240, discount: 150, tax: 104.5, cgst: 52.25, sgst: 52.25, total: 2194.5, rates: [5], lineTaxes: [104.5] },
    invoice: { subtotal: 2240, discount: 150, tax: 104.5, cgst: 52.25, sgst: 52.25, total: 2194.5, rates: [5], lineTaxes: [104.5] }
  },
  {
    id: 1008,
    coupon: '',
    recorded: { subtotal: 500, discount: 0, tax: 90, total: 590 },
    items: [
      line(8, 'Assam CTC Masala Chai 250g', 'BEV-001', '0902', 140, 1),
      line(12, 'Kokum Sherbet Concentrate 750ml', 'BEV-003', '2106', 180, 2)
    ],
    checkout: { subtotal: 500, discount: 0, tax: 90, cgst: 45, sgst: 45, total: 590, rates: [18, 18], lineTaxes: [25.2, 64.8] },
    invoice: { subtotal: 500, discount: 0, tax: 90, cgst: 45, sgst: 45, total: 590, rates: [18, 18], lineTaxes: [25.2, 64.8] }
  }
];

function figures(order) {
  const checkout = pricing.computeTotals(order.items, order.coupon);
  const invoiceFigures = invoice.computeInvoiceFigures(order);
  return { checkout, invoiceFigures };
}

for (const order of cases) {
  test(`keeps checkout and invoice totals aligned for order #${order.id}`, () => {
    const { checkout, invoiceFigures } = figures(order);

    const expectedTotals = {
      subtotal: order.checkout.subtotal,
      discount: order.checkout.discount,
      tax: order.checkout.tax,
      cgst: order.checkout.cgst,
      sgst: order.checkout.sgst,
      total: order.checkout.total
    };
    const checkoutTotals = {
      subtotal: checkout.subtotal,
      discount: checkout.discount,
      tax: checkout.tax,
      cgst: checkout.cgst,
      sgst: checkout.sgst,
      total: checkout.total
    };
    assert.deepEqual(checkoutTotals, expectedTotals);
    assert.deepEqual(checkout.lines.map((entry) => entry.gstPercent), order.checkout.rates);
    assert.deepEqual(checkout.lines.map((entry) => entry.tax), order.checkout.lineTaxes);

    const invoiceTotals = {
      subtotal: invoiceFigures.subtotal,
      discount: invoiceFigures.discount,
      tax: invoiceFigures.tax,
      cgst: invoiceFigures.cgst,
      sgst: invoiceFigures.sgst,
      total: invoiceFigures.total
    };
    assert.deepEqual(invoiceTotals, {
      subtotal: order.invoice.subtotal,
      discount: order.invoice.discount,
      tax: order.invoice.tax,
      cgst: order.invoice.cgst,
      sgst: order.invoice.sgst,
      total: order.invoice.total
    });
    assert.deepEqual(invoiceTotals, checkoutTotals);
    assert.deepEqual(invoiceFigures.rows.map((entry) => entry.gstPercent), order.invoice.rates);
    assert.deepEqual(invoiceFigures.rows.map((entry) => entry.lineTax), order.invoice.lineTaxes);

    // The snapshots preserve the recorded checkout totals for these cases.
    assert.deepEqual(
      { subtotal: checkout.subtotal, discount: checkout.discount, tax: checkout.tax, total: checkout.total },
      order.recorded
    );
  });
}

test('pricing applies the configured SAVE10 maximum discount cap', () => {
  const items = [line(1, 'Rice', 'GRN-001', '1006', 2240, 1)];
  assert.equal(pricing.computeTotals(items, 'SAVE10').discount, 150);
});

test('coupon discount is zero below its minimum subtotal in both calculations', () => {
  const order = {
    coupon: 'FLAT50',
    items: [line(1, 'Rice', 'GRN-001', '1006', 250, 1)]
  };

  assert.equal(pricing.computeTotals(order.items, order.coupon).discount, 0);
  assert.equal(invoice.computeInvoiceFigures(order).discount, 0);
});

test('checkout and invoice accept an explicit GST rate as a percentage', () => {
  const items = [{ id: 99, price: 100, qty: 1, gstRate: 12 }];
  const checkout = pricing.computeTotals(items, '');
  const invoiceFigures = invoice.computeInvoiceFigures({ items, coupon: '' });

  assert.equal(checkout.lines[0].gstPercent, 12);
  assert.equal(checkout.tax, 12);
  assert.equal(invoiceFigures.rows[0].gstPercent, 12);
  assert.equal(invoiceFigures.rows[0].lineTax, 12);
  assert.equal(invoiceFigures.tax, 12);
});
