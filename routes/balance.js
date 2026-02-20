const express = require('express');
const pool = require('../config/db');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

router.get('/balance', verifyToken, async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT balance FROM KodUser WHERE uid = ?',
      [req.user.uid]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'User not found.' });
    }

    res.json({ balance: Number(rows[0].balance) });
  } catch (err) {
    console.error('Balance error:', err);
    res.status(500).json({ error: 'Failed to fetch balance.' });
  }
});

module.exports = router;
