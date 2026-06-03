const express = require('express');
const app = express();

app.use('/', function (request, response, next){
    console.log("1")
    next();
})

app.use('/news', function (request, response, next){
    console.log("2")
    next();
})

app.use('/statistics', function (request, response, next){
    console.log("3")
    next();
})

app.use('/audios', function (request, response, next){
    console.log("4")
    next();
})

app.use(express.static(__dirname + "/public"));

app.use('/bar', function(request, response){
    response.status(404).send(`Мы не работаем для алкошей`)
})

app.use('/bank', function(request, response){
    response.sendStatus(403)
})

app.get('/', function(request, response){
 response.send("Привет Николай")
})

app.get('/news', function(request, response){
    response.send("Сегодня пятница братан")

})

app.get('/statistics', function(request, response){
    response.send("На паре минимум 3 человека")
})

app.get('/audios', function(request, response){
    response.send("Весна")
})

app.get(/(bo)?u*k+/, (request, response) => {
  response.send("Hello");
});


app.listen(3000, () => {
  console.log('Сервер работает на порту 3000');
});