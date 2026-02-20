const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const JWT_SECRET = process.env.JWT_SECRET || 'kodbank-secret-change-me';

async function verifyToken(req, res, next) {
  const token = req.cookies?.token || req.headers.authorization?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ error: 'No token provided. Please login.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    const [rows] = await pool.execute(
      'SELECT tid, uid, expiry FROM UserToken WHERE token = ? AND expiry > NOW()',
      [token]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Token expired or invalid. Please login again.' });
    }

    req.user = { username: decoded.sub, role: decoded.role, uid: decoded.uid };
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired. Please login again.' });
    }
    if (err.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid token. Please login again.' });
    }
    return res.status(401).json({ error: 'Authentication failed.' });
  }
}

module.exports = { verifyToken, JWT_SECRET };
