var express = require('express');
var store = require('../lib/store');
var ledger = require('../lib/ledger');

var router = express.Router();

router.get('/customers', function (req, res) {
  var db = store.read();
  res.json({
    customers: ledger.listCustomers(db),
    settlements: (db.settlements || []).slice(0, 25)
  });
});

router.post('/customers/:id/settle', function (req, res) {
  var db = store.read();
  var body = req.body || {};
  var customerId = Number(req.params.id);

  if (!/^\d+$/.test(req.params.id) || !Number.isSafeInteger(customerId) || customerId <= 0) {
    return res.status(400).json({ error: 'Customer ID must be a positive integer' });
  }

  if (typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'Settlement request must be an object' });
  }

  var mode = body.mode;
  if (mode === undefined || (typeof mode === 'string' && mode.trim() === '')) {
    mode = 'upi';
  } else if (typeof mode !== 'string') {
    return res.status(400).json({ error: 'Payment mode must be upi, cash, or neft' });
  } else {
    mode = mode.trim().toLowerCase();
  }

  if (['upi', 'cash', 'neft'].indexOf(mode) === -1) {
    return res.status(400).json({ error: 'Payment mode must be upi, cash, or neft' });
  }

  var note = body.note;
  if (note === undefined || (typeof note === 'string' && note.trim() === '')) {
    note = '';
  } else if (typeof note !== 'string' || note.length > 250) {
    return res.status(400).json({ error: 'Settlement note must be a string of at most 250 characters' });
  }

  var result = ledger.recordSettlement(
    db,
    customerId,
    body.amount,
    mode,
    note
  );

  if (!result.ok) {
    return res.status(400).json({ error: result.error });
  }

  store.appendAudit(
    db,
    'KHATA_SETTLEMENT',
    result.customer.name + ' settled ₹' + body.amount + ' via ' + mode.toUpperCase()
  );
  store.write(db);

  res.status(201).json(result);
});

module.exports = router;
