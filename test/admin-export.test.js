'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const store = require('../lib/store');

let exportHandler;
const originalLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === 'express') {
    return {
      Router: function () {
        return {
          get: function (path, handler) {
            if (path === '/admin/export') exportHandler = handler;
          },
          post: function () {}
        };
      }
    };
  }
  return originalLoad.apply(this, arguments);
};
try {
  require('../routes/reports');
} finally {
  Module._load = originalLoad;
}

function withRequest(secret, req, run) {
  const originalSecret = process.env.SHOPLEDGER_ADMIN_KEY;
  const originalRead = store.read;
  const data = { customers: [{ id: 1, name: 'Test customer' }] };
  let reads = 0;
  let statusCode = null;
  let jsonBody;

  if (secret === undefined) delete process.env.SHOPLEDGER_ADMIN_KEY;
  else process.env.SHOPLEDGER_ADMIN_KEY = secret;
  store.read = function () {
    reads++;
    return data;
  };

  const response = {
    sendStatus: function (code) {
      statusCode = code;
      return response;
    },
    json: function (body) {
      jsonBody = body;
      return response;
    }
  };

  try {
    exportHandler(req, response);
    run({ reads, statusCode, jsonBody, data });
  } finally {
    store.read = originalRead;
    if (originalSecret === undefined) delete process.env.SHOPLEDGER_ADMIN_KEY;
    else process.env.SHOPLEDGER_ADMIN_KEY = originalSecret;
  }
}

function request(headers, query) {
  return { headers: headers || {}, query: query || {} };
}

test('admin export returns the database for a valid Bearer secret', () => {
  withRequest('test-admin-secret', request({ authorization: 'Bearer test-admin-secret' }), (result) => {
    assert.equal(result.statusCode, null);
    assert.equal(result.reads, 1);
    assert.equal(result.jsonBody, result.data);
  });
});

test('admin export rejects missing, incorrect, and malformed authorization', () => {
  const invalidHeaders = [
    {},
    { authorization: 'Bearer wrong-secret' },
    { authorization: 'Basic test-admin-secret' },
    { authorization: 'Bearer' },
    { authorization: 'Bearer test-admin-secret extra' },
    { authorization: ['Bearer test-admin-secret'] }
  ];

  for (const headers of invalidHeaders) {
    withRequest('test-admin-secret', request(headers), (result) => {
      assert.equal(result.statusCode, 403);
      assert.equal(result.reads, 0);
      assert.equal(result.jsonBody, undefined);
    });
  }
});

test('admin export fails closed when the environment secret is missing or empty', () => {
  for (const secret of [undefined, '']) {
    withRequest(secret, request({ authorization: 'Bearer test-admin-secret' }), (result) => {
      assert.equal(result.statusCode, 403);
      assert.equal(result.reads, 0);
    });
  }
});

test('admin export rejects query-string-only credentials', () => {
  withRequest('test-admin-secret', request({}, { key: 'test-admin-secret' }), (result) => {
    assert.equal(result.statusCode, 403);
    assert.equal(result.reads, 0);
    assert.equal(result.jsonBody, undefined);
  });
});
