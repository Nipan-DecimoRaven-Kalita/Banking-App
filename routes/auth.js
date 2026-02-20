const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const pool = require('../config/db');
const { JWT_SECRET } = require('../middleware/auth');

const router = express.Router();
const JWT_EXPIRY = process.env.JWT_EXPIRY || '24h';

// Register
router.post('/register', async (req, res) => {
  try {
    const { uid, username, password, email, phone, role } = req.body;

    if (!username || !password || !email) {
      return res.status(400).json({ error: 'username, password and email are required.' });
    }

    if (role && String(role).trim() !== 'Customer') {
      return res.status(400).json({ error: 'Only Customer role is allowed.' });
    }

    const userUid = uid && String(uid).trim() ? String(uid).trim() : crypto.randomUUID();
    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.execute(
      `INSERT INTO KodUser (uid, username, email, password, balance, phone, role)
       VALUES (?, ?, ?, ?, 100000, ?, ?)`,
      [userUid, username, email, hashedPassword, phone || null, 'Customer']
    );

    res.status(201).json({ message: 'Registration successful. Please login.', redirect: '/login.html' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Username or email already exists.' });
    }
    console.error('Register error:', err);
    res.status(500).json({ error: 'Registration failed.' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required.' });
    }

    const [rows] = await pool.execute(
      'SELECT uid, username, password, role FROM KodUser WHERE username = ?',
      [username]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    const token = jwt.sign(
      { sub: user.username, role: user.role, uid: user.uid },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRY }
    );

    const decoded = jwt.decode(token);
    const expiryDate = decoded?.exp ? new Date(decoded.exp * 1000) : new Date(Date.now() + 24 * 60 * 60 * 1000);

    await pool.execute(
      'INSERT INTO UserToken (token, uid, expiry) VALUES (?, ?, ?)',
      [token, user.uid, expiryDate]
    );

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.json({ message: 'Login successful.', redirect: '/userdashboard' });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed.' });
  }
});

// Logout (optional - clear cookie)
router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out.' });
});

module.exports = router;
