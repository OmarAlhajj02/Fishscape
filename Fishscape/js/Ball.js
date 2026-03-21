class Ball extends Sprite { // class for the circular shaped bait

    // constructor for the ball bait
    constructor(cx, cy, radius, color, direction) {
        super();
        this.cx = cx;
        this.cy = cy;
        this.radius = radius;
        this.color = color;
        this.speed = 3;
        this.direction = direction;
        this.collisionSound = new Audio('sounds/collisionSound.wav');
    }

    // function to play a collision sound
    playSound() {
        this.collisionSound.currentTime = 0;
        this.collisionSound.play();
    }

    // function to make the ball float down
    floatDown() {
        this.cy += this.speed;
    }

    // function to make the ball float up
    floatUp() {
        this.cy -= this.speed;
    }

    // function to make the ball continuously move left
    moveLeft() {
        this.cx -= this.speed;
    }

    // function that controls the entire ball movement considering direction
    move() {
        this.moveLeft();
        if (this.direction === "up") {
            if (this.cy - this.radius > 40) {
                this.floatUp();
            }
        } else if (this.direction === "down") {
            if (this.cy + this.radius < 620) {
                this.floatDown();
            }
        } else {
            console.error("Invalid Direction!");
        }
    }

    // function to check collision of the ball with a sprite
    checkCollision(sprite) {
        return (this.cx < sprite.x + sprite.width &&
            this.cx + this.radius > sprite.x &&
            this.cy < sprite.y + sprite.height &&
            this.cy + this.radius > sprite.y);
    }

    // update function of the balls
    update(sprites) {
        this.move();
        // handle collision between the fish hero and the balls
        var ldeleted = false;
        sprites.forEach((sprite) => {
            if (sprite instanceof Fish && this.checkCollision(sprite)) {
                ldeleted = true;
                const livesCount = sprites.find(sprite => sprite instanceof Lives);
                (livesCount.lives)--;
                if (livesCount.lives == 0) {
                    sprite.dead = true;
                    livesCount.playSound();
                }
                this.playSound();
            }
        });
        return ldeleted;
    }

    // function to draw the balls
    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.cx, this.cy, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.closePath();
    }
}

