class Background extends Sprite { // class for the scrolling background image 

    constructor(src, speed) {
        super();
        this.img = new Image();
        this.img.src = src;
        this.speed = speed;
        this.x = 0;
    }

    update() {
        this.x += this.speed;
        if (this.x >= canvas.width) {
            this.x = 0;
        }
    }

    draw(ctx) {
        if (this.img.complete) {
            ctx.drawImage(this.img, this.x, 40, canvas.width, canvas.height);
            ctx.drawImage(this.img, this.x - canvas.width, 40, canvas.width, canvas.height);
        }
    }
}
