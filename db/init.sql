-- Kodbank: KodUser table
CREATE TABLE IF NOT EXISTS KodUser (
  uid VARCHAR(36) PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL,
  password VARCHAR(255) NOT NULL,
  balance DECIMAL(15, 2) NOT NULL DEFAULT 100000.00,
  phone VARCHAR(20),
  role ENUM('Customer', 'Manager', 'Admin') NOT NULL DEFAULT 'Customer'
);

-- Kodbank: UserToken table (JWT storage)
CREATE TABLE IF NOT EXISTS UserToken (
  tid INT AUTO_INCREMENT PRIMARY KEY,
  token VARCHAR(512) NOT NULL,
  uid VARCHAR(36) NOT NULL,
  expiry DATETIME NOT NULL,
  FOREIGN KEY (uid) REFERENCES KodUser(uid) ON DELETE CASCADE,
  INDEX idx_token (token(100)),
  INDEX idx_uid (uid),
  INDEX idx_expiry (expiry)
);
