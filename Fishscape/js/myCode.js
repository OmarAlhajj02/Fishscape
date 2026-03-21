//main file

var game = new Game();

const menu = new Menu(game);
game.addSprite(menu);

if (menu.gameMustStart) {
    var logic = new Logic(game);
    game.addSprite(logic);
}

game.animate();