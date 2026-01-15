require('dotenv').config();
const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const users = [
  { username: 'mhs1', password: '123456' },
  { username: 'mhs2', password: '654321' }
];

app.get('/', (req, res) => {
  res.send('Auth Service aktif 🚀');
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username dan Password wajib diisi' });
  }

  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Login gagal, username atau password salah' });
  }

  const payload = { username: user.username };
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

  res.json({
    message: 'Login sukses',
    token
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Auth Service berjalan di http://localhost:${PORT}`);
});
