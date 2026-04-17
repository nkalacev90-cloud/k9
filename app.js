const express = require("express");

const app = express();

app.use("/audios", function(request, response, next){
       console.log("Middleware 1");
       next();
});

app.use(express.static(__dirname + "/public"))
app.use("/", function(request, response, next){
       console.log("Middleware 2");
       response.sendFile(__dirname + "/index.html")
       next();
}); 

app.use("/bar", function (request, response) {
    response.status(404).send('Простите но мы не роботаем с алкошами')
})

app.use("/storage", function (request, response) {
    response.sendStatus(403)
})

app.use("/statistics", function(request, response, next){
       console.log("Middleware 3");
       next();
});

app.use("news", function(request, response, next){
       console.log("Middleware 4");
       next();
});

app.get("/", function(request, response){
    response.send("<h1>Привет Николай</h1>")
});

app.get("/news", function(request, response){
    response.send("<h1>Сегодня пятница братан</h1>")
});


app.get("/statistics", function(request, response){
    response.send("<h1>На каждой паре как минимум 3 человека</h1>")
});

app.get("/au+(di)?os*", function(request, response){
    response.send("<h1>Весна</h1>")
});

app.listen(3000);