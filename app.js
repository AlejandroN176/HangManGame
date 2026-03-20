const path = require("path");
const express = require("express");
const bodyParser = require('body-parser');
const router = express.Router();


const gameRoutes = require("./routes/game");
const expressHbs = require('express-handlebars');
const app = express();

app.engine('hbs', expressHbs.engine({ extname: "hbs", defaultLayout: "main-layout", layoutsDir: "views/layouts",}));
app.set('view engine', 'hbs');
app.set('views', 'views');

const Words = require("./Words");
app.use( bodyParser.urlencoded({extended:false}) );
app.use( express.static(path.join(__dirname, 'public')));
app.get("/", (req, res) => {
    res.redirect("/game")
})
app.use('/game', gameRoutes.routes);




const port = 3000;
app.listen(port);
console.log("listening on port " + port);