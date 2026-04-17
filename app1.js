const express = require('express');
const app = express();


app.get('/users/:id', (req, res) => {
  const userId = req.params.id;
  res.send('Пользователь с ID ${userId}');
});

app.post('/users', (req, res) => {
  const newUser = req.body;
  res.send('Пользователь добавлен');
});

app.put('/users/:id', (req, res) => {
  const userId = req.params.id;
  const updatedData = req.body;
  res.send(`Пользователь с ID ${userId} обновлён`);
});

app.delete('/users/:id', (req, res) => {
  const userId = req.params.id;
  res.send(`Пользователь с ID ${userId} удалён`);
});

app.listen(3000, () => {
  console.log('Сервер запущен на порту 2000');
});