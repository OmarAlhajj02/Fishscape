class BallSpawner extends Sprite { // class to spawn four different balls: purple for up, and pink for down

    constructor() {
        super();
        this.ballSpawned = false;
    }

    createBalls(sprites) {
        if (!this.ballSpawned) {
            const ball1 = new Ball(700, 590, 40, 'purple', 'up');
            sprites.push(ball1);
            const ball2 = new Ball(850, 80, 40, 'pink', 'down');
            sprites.push(ball2);
            const ball3 = new Ball(1000, 590, 40, 'purple', 'up');
            sprites.push(ball3);
            const ball4 = new Ball(1200, 80, 40, 'pink', 'down');
            sprites.push(ball4);
            this.ballSpawned = true;
        }
    }

    update(sprites) {
        this.createBalls(sprites);
    }
}

