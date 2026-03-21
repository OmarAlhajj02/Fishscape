class Food extends Sprite { // class of smaller fish shaped food objects to be eaten by the shark

    // food constructor
    constructor(x, y, imagePath, speed, width, height) {
        super();
        this.x = x;
        this.y = y;
        var foodSpritesheet = new Image();
        foodSpritesheet.src = imagePath;
        this.spritesheet = foodSpritesheet;
        this.speed = speed;
        this.waveAmplitude = 4;
        this.waveFrequency = 0.05;
        this.timePerFrame = 100;
        this.numberOfFrames = 4;
        this.frameIndex = 0;
        this.lastUpdate = Date.now();
        this.sheetwidth = width;
        this.width = this.sheetwidth / this.numberOfFrames;
        this.height = height;
        this.eatingSound = new Audio('sounds/fishSound.wav');
    }

    // play collision sound
    playSound() {
        this.eatingSound.currentTime = 0;
        this.eatingSound.play();
    }

    // check collision of food with another sprite
    checkCollision(sprite) {
        return (this.x < sprite.x + sprite.width &&
            this.x + this.width > sprite.x &&
            this.y < sprite.y + sprite.height &&
            this.y + this.height > sprite.y);
    }

    // control the movement of the food spritesheets
    movingSheet() {
        if (Date.now() - this.lastUpdate >= this.timePerFrame) {
            this.frameIndex++;
            if (this.frameIndex >= this.numberOfFrames) {
                this.frameIndex = 0;
            }
            this.lastUpdate = Date.now();
        }
    }

    // update function for the food sprite
    update(sprites, keys) {
        this.movingSheet();
        // giving the food special movement inclination
        this.x -= this.speed;
        this.y += Math.sin(this.x * this.waveFrequency) * this.waveAmplitude;
        if (this.x + this.radius * 2 < 0) {
            return true;
        }
        // handle collision of food and the shark
        var ldeleted = false;
        sprites.forEach((sprite) => {
            if (sprite instanceof Fish && this.checkCollision(sprite)) {
                this.playSound();
                ldeleted = true;
                const scoring = sprites.find(sprite => sprite instanceof Score);
                scoring.addScore(1);
                sprite.speed += 0.5;
            }
        });
        return ldeleted;
    }

    // drawing the food sprites
    draw(ctx) {
        ctx.drawImage(
            this.spritesheet,
            this.frameIndex * this.width,
            0,
            this.width,
            this.height,
            this.x,
            this.y,
            this.width,
            this.height
        );
    }
}
