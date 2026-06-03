const express = require('express');
const app = express();

app.use(function(request, response){
  response.sendFile(__dirname + "/index.html")
})

app.listen(4000, () => {
  console.log('Сервер запущен на порту 4000');
});