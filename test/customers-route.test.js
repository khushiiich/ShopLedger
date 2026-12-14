'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const store = require('../lib/store');

let settleHandler;
const originalLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === 'express') {
    return {
      Router: function () {
        return {
          get: function () {},
          post: function (path, handler) {
            if (path === '/customers/:id/settle') settleHandler = handler;
          }
        };
      }
    };
  }
  return originalLoad.apply(this, arguments);
};
try {
  require('../routes/customers');
} finally {
  Module._load = originalLoad;
}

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
    settlements: []
  };
}

async function withRoute(run) {
  const db = createDb();
  const writes = [];
  const audits = [];
  const originalRead = store.read;
  const originalWrite = store.write;
  const originalAppendAudit = store.appendAudit;

  store.read = () => db;
  store.write = (data) => writes.push(data);
  store.appendAudit = (data, action, details) => audits.push({ data, action, details });

  function post(id, body) {
    let status = 200;
    let responseBody;
    const response = {
      status: function (code) {
        status = code;
        return response;
      },
      json: function (data) {
        responseBody = data;
        return response;
      }
    };

    settleHandler({ params: { id: id }, body: body }, response);
    return { status: status, body: responseBody };
  }

  try {
    await run({
      db,
      writes,
      audits,
      post
    });
  } finally {
    store.read = originalRead;
    store.write = originalWrite;
    store.appendAudit = originalAppendAudit;
  }
}

test('settlement route accepts positive integer IDs and existing payment modes', async () => {
  await withRoute(async ({ db, writes, audits, post }) => {
    for (const mode of ['upi', 'cash', 'neft']) {
      const response = post('7', {
        amount: '25',
        mode,
        note: 'Counter reference'
      });

      assert.equal(response.status, 201);
      assert.equal(response.body.settlement.mode, mode);
      assert.equal(response.body.settlement.note, 'Counter reference');
      assert.equal(response.body.settlement.amount, 25);
    }

    assert.equal(db.customers[0].totalSettled, 95);
    assert.equal(db.settlements.length, 3);
    assert.equal(writes.length, 3);
    assert.equal(audits.length, 3);
  });
});

test('settlement route defaults omitted or blank mode and note', async () => {
  await withRoute(async ({ db, post }) => {
    const omitted = post('7', { amount: '1' });
    const blank = post('7', {
      amount: '1',
      mode: '  ',
      note: '  '
    });

    assert.equal(omitted.status, 201);
    assert.equal(omitted.body.settlement.mode, 'upi');
    assert.equal(omitted.body.settlement.note, 'Khata settlement');
    assert.equal(blank.status, 201);
    assert.equal(blank.body.settlement.mode, 'upi');
    assert.equal(blank.body.settlement.note, 'Khata settlement');
    assert.equal(db.settlements.length, 2);
  });
});

test('settlement route rejects malformed customer IDs without writes or audits', async () => {
  await withRoute(async ({ db, writes, audits, post }) => {
    const before = structuredClone(db);
    for (const id of ['0', '-7', '1.5', '1e1', 'abc', '9007199254740992']) {
      const response = post(id, { amount: 1 });
      assert.equal(response.status, 400, id);
      assert.deepEqual(db, before);
    }
    assert.equal(writes.length, 0);
    assert.equal(audits.length, 0);
  });
});

test('settlement route rejects unsupported payment modes without mutation', async () => {
  await withRoute(async ({ db, writes, audits, post }) => {
    const before = structuredClone(db);
    for (const mode of ['card', 5, null, {}]) {
      const response = post('7', { amount: 1, mode });
      assert.equal(response.status, 400);
      assert.deepEqual(db, before);
    }
    assert.equal(writes.length, 0);
    assert.equal(audits.length, 0);
  });
});

test('settlement route requires string notes no longer than 250 characters', async () => {
  await withRoute(async ({ db, writes, audits, post }) => {
    const before = structuredClone(db);
    for (const note of [5, null, {}, 'x'.repeat(251)]) {
      const response = post('7', { amount: 1, note });
      assert.equal(response.status, 400);
      assert.deepEqual(db, before);
    }

    const response = post('7', {
      amount: 1,
      note: 'x'.repeat(250)
    });
    assert.equal(response.status, 201);
    assert.equal(response.body.settlement.note.length, 250);
    assert.equal(writes.length, 1);
    assert.equal(audits.length, 1);
  });
});

test('invalid settlement amounts stay delegated to the ledger and do not persist', async () => {
  await withRoute(async ({ db, writes, audits, post }) => {
    const before = structuredClone(db);
    const response = post('7', {
      amount: 'abc',
      mode: 'cash',
      note: 'reference'
    });

    assert.equal(response.status, 400);
    assert.deepEqual(db, before);
    assert.equal(writes.length, 0);
    assert.equal(audits.length, 0);
  });
});
