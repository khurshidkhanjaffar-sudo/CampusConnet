require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('./db');

(async () => {
  const email = process.env.ADMIN_EMAIL || 'admin@campus.local';
  const password = process.env.ADMIN_PASSWORD || 'Admin@123';

  const [rows] = await db.execute('SELECT id FROM users WHERE email = ?', [email]);
  if (rows.length) {
    console.log('Admin already exists:', email);
  } else {
    const hash = await bcrypt.hash(password, 10);
    await db.execute(
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
      ['Administrator', email, hash, 'admin']
    );
    console.log('Admin created:', email);
  }
  process.exit(0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
