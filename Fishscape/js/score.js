class Score extends Sprite { //class for the score of the player, every piece of food eaten is one point

    constructor(x, y) {
        super();
        this.x = x;
        this.y = y;
        this.score = 0;
    }

    addScore(points) {
        this.score += points;
    }

    draw(ctx) {
        ctx.fillStyle = 'blue';
        ctx.font = '25px Arial bold';
        ctx.fillText('Your Score: ' + this.score, 700, 30);
    }
}
