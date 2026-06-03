const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const { users } = require('../data/store');
const { JWT_SECRET, auth } = require('../middleware/auth');

const router = express.Router();

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
  const { password: _, ...userData } = user;
  res.json({ token, user: userData });
});

router.post('/register', async (req, res) => {
  const { name, email, password, batch, branch, company, designation, location, phone } = req.body;
  if (users.find(u => u.email === email)) return res.status(400).json({ message: 'Email already registered' });
  const hashed = await bcrypt.hash(password, 10);
  const newUser = {
    id: uuidv4(),
    name, email,
    password: hashed,
    role: 'alumni',
    batch: batch || '',
    branch: branch || '',
    company: company || '',
    designation: designation || '',
    location: location || '',
    phone: phone || '',
    bio: '',
    avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
    linkedin: '',
    skills: [],
    joinedAt: new Date().toISOString().split('T')[0]
  };
  users.push(newUser);
  const token = jwt.sign({ id: newUser.id, email: newUser.email, role: newUser.role, name: newUser.name }, JWT_SECRET, { expiresIn: '7d' });
  const { password: _, ...userData } = newUser;
  res.status(201).json({ token, user: userData });
});

router.get('/me', auth, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  const { password: _, ...userData } = user;
  res.json(userData);
});

router.put('/profile', auth, async (req, res) => {
  const idx = users.findIndex(u => u.id === req.user.id);
  if (idx === -1) return res.status(404).json({ message: 'User not found' });
  const allowed = ['name', 'bio', 'company', 'designation', 'location', 'phone', 'linkedin', 'skills', 'batch', 'branch'];
  allowed.forEach(field => { if (req.body[field] !== undefined) users[idx][field] = req.body[field]; });
  const { password: _, ...userData } = users[idx];
  res.json(userData);
});

module.exports = router;
