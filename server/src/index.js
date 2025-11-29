const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Simple in-memory stores (for starters)
const users = {};
const games = [
  { id: 'g-fish', name: 'Fish Frenzy', subtitle: 'Arcade shooter', icon: '🐟' },
  { id: 'g-dragon', name: 'Dragon Spin', subtitle: 'Prize drop', icon: '🐉' },
  { id: 'g-ocean', name: 'Ocean King', subtitle: 'King of the sea', icon: '👑' }
];

app.post('/auth/login', (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ ok:false, error:'username required' });
  const id = uuidv4();
  const user = { id, username, coins: 1000 };
  users[id] = user;
  return res.json({ ok:true, user });
});

app.post('/auth/register', (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ ok:false, error:'username required' });
  const id = uuidv4();
  const user = { id, username, coins: 1000 };
  users[id] = user;
  return res.json({ ok:true, user });
});

app.get('/games', (req, res) => {
  res.json(games);
});

app.get('/', (req, res) => res.json({ message: 'FireKirin Platform Server' }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('Server running on port', PORT));
