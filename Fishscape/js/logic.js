class Logic extends Sprite { // Logic class to organize sprites needed

    // constructor of a logic sprite
    constructor(game) {
        super();
        this.game = game;
        this.created = false;
        this.createSprites();
        this.bindRestart();
    }

    // function encompassing all necessary sprites to be created
    createSprites() {
        if (this.game instanceof Game && this.created == false) {

            const background = new Background('images/sea_img.png', 2);
            (this.game).addSprite(background);

            const fish = new Fish('images/sheet.png', 5, 111);
            (this.game).addSprite(fish);

            const score = new Score(10, 10);
            (this.game).addSprite(score);

            const lives = new Lives(400, 10);
            (this.game).addSprite(lives);

            const timer = new Timer(700, 10);
            (this.game).addSprite(timer);

            var spawner = new Spawner();
            (this.game).addSprite(spawner);

            this.created = true;
        }
    }

    // function to empty and then refill the sprites
    restart() {
        this.created = false;
        (this.game).paused = false;
        (this.game).sprites = [];
        this.createSprites();
    }

    // function to check if the player lost by checking the lives count
    checkLoss() {
        if (this.game instanceof Game) {
            return this.game.sprites.some(sprite => sprite instanceof Lives && sprite.lives == 0);
        }
    }

    // function to bind restarting through by key or loss
    bindRestart() {
        document.addEventListener('keydown', e => {
            if (e.key === 'r' || this.checkLoss()) {
                this.restart();
            }
        });
    }


}