class Fish extends Sprite { //class for the fish (or in this case shark) object

    // fish constructor
    constructor(imagePath, x, y) {
        super();
        var fishSpritesheet = new Image();
        fishSpritesheet.src = imagePath;
        this.spritesheet = fishSpritesheet;
        this.x = x;
        this.y = y;
        this.speed = 10;
        this.timePerFrame = 100;
        this.numberOfFrames = 4;
        this.frameIndex = 0;
        this.lastUpdate = Date.now();
        this.sheetwidth = 608;
        this.width = this.sheetwidth / this.numberOfFrames;
        this.height = 111;
        this.dead = false;
    }

    // fish moves up
    moveUp() {
        if (this.y - this.speed > 45) {
            this.y -= this.speed;
        }
    }

    // fish moves down
    moveDown() {
        if (this.y + this.speed + 120 < canvas.height) {
            this.y += this.speed;
        }
    }

    // fish moves left
    moveLeft() {
        if (this.x - this.speed > 10) {
            this.x -= this.speed;
        }
    }

    // fish moves right
    moveRight() {
        if (this.x + this.speed + 160 < canvas.width) {
            this.x += this.speed;
        }
    }

    // general fish movement
    movingFish(keys) {
        switch (true) {
            case keys['ArrowUp']:
                this.moveUp();
                break;
            case keys['ArrowDown']:
                this.moveDown();
                break;
            case keys['ArrowLeft']:
                this.moveLeft();
                break;
            case keys['ArrowRight']:
                this.moveRight();
                break;
            default:
                break;
        }
    }

    // control the fish spritesheet appearence
    movingSheet() {
        if (Date.now() - this.lastUpdate >= this.timePerFrame) {
            this.frameIndex++;
            if (this.frameIndex >= this.numberOfFrames) {
                this.frameIndex = 0;
            }
            this.lastUpdate = Date.now();
        }
    }

    // update function for the fish sprite
    update(sprites, keys) {
        this.movingFish(keys);
        this.movingSheet();
        return this.dead;
    }

    // drawing the fish hero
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