
'use strict';

var fs = require('fs');
var path = require('path');

var DATA_DIR = path.join(__dirname, '..', 'data');
var DB_TEMPLATE_FILE = path.join(DATA_DIR, 'db.example.json');

// Allows deployment platforms to provide a persistent database location.
var DB_FILE = process.env.SHOPLEDGER_DB_PATH
  ? path.resolve(process.env.SHOPLEDGER_DB_PATH)
  : path.join(DATA_DIR, 'db.json');

function ensureDatabaseFile() {
  if (fs.existsSync(DB_FILE)) {
    return;
  }

  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
  fs.copyFileSync(DB_TEMPLATE_FILE, DB_FILE);
}

function ensureStructure(db) {
  if (!db.products) db.products = [];
  if (!db.orders) db.orders = [];
  if (!db.customers) db.customers = [];
  if (!db.settlements) db.settlements = [];
  if (!db.auditLog) db.auditLog = [];
  if (!db.nextOrderId) db.nextOrderId = 1001;
  if (!db.nextSettlementId) db.nextSettlementId = 501;

  return db;
}

exports.read = function () {
  ensureDatabaseFile();

  var raw = fs.readFileSync(DB_FILE, 'utf8').replace(/^\uFEFF/, '');
  var parsed = JSON.parse(raw);

  return ensureStructure(parsed);
};

exports.write = function (db) {
  ensureDatabaseFile();
  ensureStructure(db);

  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
};

exports.appendAudit = function (db, action, details) {
  if (!db.auditLog) db.auditLog = [];

  db.auditLog.unshift({
    ts: new Date().toISOString(),
    action: action,
    details: details || ''
  });

  if (db.auditLog.length > 100) {
    db.auditLog = db.auditLog.slice(0, 100);
  }
};
