class Timer extends Sprite { //class to keep track of the time elapsed since starting the game

    constructor(x, y) {
        super();
        this.x = x;
        this.y = y;
        this.frames = 0;
    }

    update() {
        this.frames++;
    }

    draw(ctx) {
        ctx.fillStyle = 'blue';
        ctx.font = '25px Arial bold';
        ctx.fillText('Time Passed (s): ' + parseInt(this.frames / 60), 100, 30);
    }
}