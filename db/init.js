const fs = require('fs');
const path = require('path');
const pool = require('../config/db');

async function init() {
  try {
    console.log('Creating KodUser table...');
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS KodUser (
        uid VARCHAR(36) PRIMARY KEY,
        username VARCHAR(100) NOT NULL UNIQUE,
        email VARCHAR(255) NOT NULL,
        password VARCHAR(255) NOT NULL,
        balance DECIMAL(15, 2) NOT NULL DEFAULT 100000.00,
        phone VARCHAR(20),
        role ENUM('Customer', 'Manager', 'Admin') NOT NULL DEFAULT 'Customer'
      )
    `);
    console.log('✓ KodUser table created');

    console.log('Creating UserToken table...');
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS UserToken (
        tid INT AUTO_INCREMENT PRIMARY KEY,
        token VARCHAR(512) NOT NULL,
        uid VARCHAR(36) NOT NULL,
        expiry DATETIME NOT NULL,
        FOREIGN KEY (uid) REFERENCES KodUser(uid) ON DELETE CASCADE,
        INDEX idx_token (token(100)),
        INDEX idx_uid (uid),
        INDEX idx_expiry (expiry)
      )
    `);
    console.log('✓ UserToken table created');
    
    console.log('\nDatabase tables created successfully.');
    process.exit(0);
  } catch (err) {
    console.error('Error creating tables:', err.message);
    console.error(err);
    process.exit(1);
  }
}

init().catch((err) => {
  console.error(err);
  process.exit(1);
});
