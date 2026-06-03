const express = require('express');
const app = express();
const PORT = 3000;

// Middleware для парсинга JSON
app.use(express.json());

// В памяти храним «базу данных» пользователей
let users = [
  { id: 1, name: 'Анна', age: 25 },
  { id: 2, name: 'Борис', age: 30 }
];

// GET — получить всех пользователей
app.get('/api/users', (req, res) => {
  res.json(users);
});

// GET — получить пользователя по ID
app.get('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const user = users.find(u => u.id === userId);
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: 'Пользователь не найден' });
  }
});

// POST — создать нового пользователя
app.post('/api/users', (req, res) => {
  const { name, age } = req.body;
  if (!name || !age) {
    return res.status(400).json({ error: 'Имя и возраст обязательны' });
  }
  const newUser = {
    id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
    name,
    age
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT — обновить пользователя по ID
app.put('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex === -1) {
    return res.status(404).json({ error: 'Пользователь не найден' });
  }
  const { name, age } = req.body;
  users[userIndex] = { id: userId, name, age };
  res.json(users[userIndex]);
});

// DELETE — удалить пользователя по ID
app.delete('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex === -1) {
    return res.status(404).json({ error: 'Пользователь не найден' });
  }
  const deletedUser = users.splice(userIndex, 1)[0];
  res.json({ message: 'Пользователь удалён', user: deletedUser });
});

// use — middleware для логирования всех запросов
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});