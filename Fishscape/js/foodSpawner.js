class FoodSpawner extends Sprite { //spawner class for three food fish

    // three types of fish, with randomized locations, and at a maximum rate of 10 per type

    constructor() {
        super();
        this.phase = 1;
        this.red = [];
        this.green = [];
        this.yellow = [];
        this.redX = canvas.width - 30;
        this.greenX = canvas.width - 30;
        this.yellowX = canvas.width - 30;
    }

    getRandomY() {
        return Math.random() * (620 - 30) + 35;
    }

    spawnRedFood(sprites) {
        if (this.red.length < 10) {
            const r = new Food(this.redX, this.getRandomY(), 'images/red_fish.png', 5, 169, 23);
            this.red.push(r);
            sprites.push(r);
            this.redX -= 30;
        }
    }

    spawnGreenFood(sprites) {
        if (this.green.length < 10) {
            const g = new Food(this.greenX, this.getRandomY(), 'images/green_fish.png', 5, 200, 26);
            this.green.push(g);
            sprites.push(g);
            this.greenX -= 30;
        }
    }

    spawnYellowFood(sprites) {
        if (this.yellow.length < 10) {
            const y = new Food(this.yellowX, this.getRandomY(), 'images/yellow_fish.png', 5, 200, 40);
            this.yellow.push(y);
            sprites.push(y);
            this.yellowX -= 30;
        }
    }

    foodSpawner(sprites) {
        switch (this.phase) {
            case 1:
                this.spawnRedFood(sprites);
                if (this.red.length >= 10) {
                    this.phase = 2;
                }
                break;
            case 2:
                this.spawnGreenFood(sprites);
                if (this.green.length >= 10) {
                    this.phase = 3;
                }
                break;
            case 3:
                this.spawnYellowFood(sprites);
                if (this.yellow.length >= 10) {
                    this.phase = 4;
                }
                break;
            default:
                break;
        }
    }


    update(sprites) {
        this.foodSpawner(sprites);
    }
}
