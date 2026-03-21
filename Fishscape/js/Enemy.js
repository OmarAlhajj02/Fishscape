class Enemy extends Sprite { // class to represent the green enemy algae 

    // enemy constructor
    constructor(x, y, width, height, speed, color) {
        super();
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.speed = speed;
        this.color = color;
        this.collisionSound = new Audio('sounds/collisionSound.wav');
    }

    // function to play collision sound
    playSound() {
        this.collisionSound.currentTime = 0;
        this.collisionSound.play();
    }

    // function that controls the enemy movement leftwards
    enemyMovement() {
        this.x -= this.speed;
        if (this.x == 0) return true;
    }

    // function to check if the enemy collides with a sprite
    checkCollision(sprite) {
        return (this.x < sprite.x + sprite.width &&
            this.x + this.width > sprite.x &&
            this.y < sprite.y + sprite.height &&
            this.y + this.height > sprite.y);
    }

    // update function for the enemy
    update(sprites) {
        this.enemyMovement();
        // handle collision between the fish hero and the enemy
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

    // function to draw the enemy
    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}