const pool = require('../config/db');

async function verify() {
  try {
    console.log('Checking database connection...');
    const [rows] = await pool.execute('SELECT DATABASE() as db');
    console.log('Connected to database:', rows[0].db);
    
    console.log('\nChecking for KodUser table...');
    const [tables] = await pool.execute(
      "SHOW TABLES LIKE 'KodUser'"
    );
    
    if (tables.length > 0) {
      console.log('✓ KodUser table exists');
      const [columns] = await pool.execute('DESCRIBE KodUser');
      console.log('Columns:', columns.map(c => c.Field).join(', '));
    } else {
      console.log('✗ KodUser table NOT found');
      const [allTables] = await pool.execute('SHOW TABLES');
      console.log('Existing tables:', allTables.map(t => Object.values(t)[0]).join(', ') || 'None');
    }
    
    console.log('\nChecking for UserToken table...');
    const [tokenTables] = await pool.execute(
      "SHOW TABLES LIKE 'UserToken'"
    );
    
    if (tokenTables.length > 0) {
      console.log('✓ UserToken table exists');
    } else {
      console.log('✗ UserToken table NOT found');
    }
    
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    console.error(err);
    process.exit(1);
  }
}

verify();
