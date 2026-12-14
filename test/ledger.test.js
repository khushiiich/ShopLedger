'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const ledger = require('../lib/ledger');

function createDb() {
  return {
    nextSettlementId: 501,
    customers: [{
      id: 7,
      name: 'Asha Traders',
      openingBalance: 10,
      totalBilled: 100,
      totalSettled: 20,
      balance: 90
    }],
    settlements: [{ id: 500, customerId: 7, amount: 5 }]
  };
}

for (const [label, amount] of [['number', 25], ['numeric string', '25']]) {
  test(`recordSettlement adds a valid ${label} numerically`, () => {
    const db = createDb();

    const result = ledger.recordSettlement(db, 7, amount);

    assert.equal(result.ok, true);
    assert.equal(result.customer.totalSettled, 45);
    assert.equal(result.customer.balance, 65);
    assert.equal(result.settlement.amount, 25);
    assert.equal(typeof result.settlement.amount, 'number');
    assert.equal(db.nextSettlementId, 502);
    assert.equal(db.settlements.length, 2);
    assert.equal(db.settlements[0], result.settlement);
  });
}

test('recordSettlement preserves valid positive decimal amounts', () => {
  const db = createDb();

  const result = ledger.recordSettlement(db, 7, 2.5);

  assert.equal(result.ok, true);
  assert.equal(result.customer.totalSettled, 22.5);
  assert.equal(result.customer.balance, 87.5);
  assert.equal(result.settlement.amount, 2.5);
});

const invalidAmounts = [
  ['empty string', ''],
  ['whitespace string', '   '],
  ['non-numeric string', 'abc'],
  ['NaN', NaN],
  ['positive Infinity', Infinity],
  ['negative Infinity', -Infinity],
  ['zero', 0],
  ['negative number', -25],
  ['null', null],
  ['undefined', undefined],
  ['boolean', true],
  ['object', {}]
];

for (const [label, amount] of invalidAmounts) {
  test(`recordSettlement rejects ${label} without mutating the database`, () => {
    const db = createDb();
    const before = structuredClone(db);

    const result = ledger.recordSettlement(db, 7, amount);

    assert.equal(result.ok, false);
    assert.deepEqual(db, before);
  });
}
