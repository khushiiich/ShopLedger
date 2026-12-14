'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const orders = require('../lib/orders');

function listDates(dates, filters) {
  return orders.list({
    orders: dates.map((date, index) => ({ id: index + 1, date: date }))
  }, filters).map((order) => order.id);
}

test('orders sort newest first for different days in the same month', () => {
  assert.deepEqual(listDates(['04/03/2022', '15/03/2022']), [2, 1]);
});

test('orders sort newest first across months in the same year', () => {
  assert.deepEqual(listDates(['28/01/2022', '02/02/2022']), [2, 1]);
});

test('orders sort newest first across years', () => {
  assert.deepEqual(listDates(['31/12/2022', '01/01/2023']), [2, 1]);
});

test('orders sort newest first across a month and year boundary', () => {
  assert.deepEqual(listDates(['28/12/2021', '05/01/2022']), [2, 1]);
});

test('orders with equal dates keep their original order', () => {
  assert.deepEqual(listDates(['05/01/2022', '05/01/2022', '05/01/2022']), [1, 2, 3]);
});

test('from and to date filters include both boundary dates across a year boundary', () => {
  const db = {
    orders: [
      { id: 1, date: '27/12/2021' },
      { id: 2, date: '28/12/2021' },
      { id: 3, date: '31/12/2021' },
      { id: 4, date: '01/01/2022' },
      { id: 5, date: '05/01/2022' },
      { id: 6, date: '06/01/2022' }
    ]
  };

  assert.deepEqual(
    orders.list(db, { from: '2021-12-28', to: '2022-01-05' }).map((order) => order.id),
    [5, 4, 3, 2]
  );
});
