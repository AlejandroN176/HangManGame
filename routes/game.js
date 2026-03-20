    const express = require('express');
const router = express.Router();
const gameController = require('../controllers/game')
console.log("incontroller");
router.get('/', gameController.updatePage);
router.post('/newgame', gameController.newGame);
router.get('/guess', gameController.guess)


exports.routes = router;