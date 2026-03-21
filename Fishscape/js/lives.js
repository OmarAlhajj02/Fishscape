class Lives extends Sprite { //class representing the lives of the user with a maximum of three

    // Lives sprite constructor
    constructor(x, y) {
        super();
        this.x = x;
        this.y = y;
        this.lives = 3;
        this.lossSound = new Audio('sounds/lossSound.wav');
    }

    // Function to play a sound when lives hit zero
    playSound() {
        this.lossSound.currentTime = 0;
        this.lossSound.play();
    }

    // Drawing the lives sprite in the top right corner
    draw(ctx) {
        if (this.lives > 0) {
            ctx.fillText('Lives Left: ' + this.lives, 1250, 30);
            ctx.fillStyle = 'blue';
            ctx.font = '25px Arial bold';
        }
        else if (this.lives == 0) {
            ctx.fillText('No More Lives!', 1200, 30);
            ctx.fillStyle = 'blue';
            ctx.font = '25px Arial bold';
        }
        else {
            console.log("Error in lives?!");
        }
    }
}
