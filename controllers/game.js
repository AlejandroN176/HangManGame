const Words = require("../Words");
const gameState = {
    hidden: "",
    right: 0,
    wrong: 0,
    img: "1",
    randword: {},
    letters: {constructor() {}},
    hint: {},
    display: "hidden",
    won: false,
    lost: false,

    }

exports.updatePage = (req, res) => {
    res.render("game/game", {
        hidden: gameState.hidden,
        hang: `/imgs/${gameState.img}.png`,
        letters: gameState.letters,
        hint: gameState.hint,
        right: gameState.right,
        wrong: gameState.wrong,
        wrongLeft: (4-gameState.wrong),
        display: gameState.display,
        won: gameState.won,
        lost: gameState.lost,
    });
}
exports.newGame = (req,res,) => {
    let words = new Words();
    let randword = words.getRandomWord();
    gameState.letters = this.letters = [{letter: 'a'}, {letter: 'b'}, {letter: 'c'}, {letter: 'd'}, {letter: 'e'}, {letter: 'f'},
            {letter: 'g'}, {letter: 'h'}, {letter: 'i'}, {letter: 'j'}, {letter: 'k'}, {letter: 'l'}, {letter: 'm'},
            {letter: 'n'}, {letter: 'o'}, {letter: 'p'}, {letter: 'q'}, {letter: 'r'}, {letter: 's'}, {letter: 't'},
            {letter: 'u'}, {letter: 'v'}, {letter: 'w'}, {letter: 'x'}, {letter: 'y'}, {letter: 'z'}];
    gameState.randword = randword;
    gameState.hint = randword.hint;
    gameState.hidden = "_ ".repeat(randword.word.length);
    gameState.right = 0;
    gameState.wrong = 0;
    gameState.img = 1;
    gameState.display = "visible";
    gameState.won = false;
    gameState.lost = false;
    res.redirect("/game");
}

exports.guess= (req,res) => {
    let option = req.query.option;
    let found = false;
    let temp = "";
    console.log(option);
    let splitword = "";
     for(let i = 0; i < gameState.randword.word.length; i++) {
         splitword += gameState.randword.word[i];
         splitword += " ";
     }
    console.log(splitword);
    console.log(gameState.hidden);
    for(let i=0; i< gameState.letters.length; i++) {
        if(gameState.letters[i].letter == option){
            gameState.letters.splice(i, 1);
        }
    }
    for(let i=0; i< splitword.length; i++) {
        if(splitword.toString().charAt(i) == option) {
            temp += option;
            found = true;
        }else{
            if(gameState.hidden.toString().charAt(i).toLowerCase() !=
                gameState.hidden.toString().charAt(i).toUpperCase()){
                console.log("is word and matches")
                temp += gameState.hidden.charAt(i);
            } else{
                temp += gameState.hidden.charAt(i);
            }
        }
    }
    gameState.hidden = temp;
    if(found == true) {
        gameState.right++;
    }
    else{
        gameState.wrong++;
        if(gameState.wrong == 4){
            gameState.display = "hidden";
            gameState.lost = true;
        }
        else {
            let temp = parseInt(gameState.img);
            temp++;
            gameState.img = temp.toString();
            gameState.img++;
        }
    }
    if(splitword == gameState.hidden){
        gameState.won = true;
        gameState.display = "hidden";
    }
    res.redirect('/game');
}