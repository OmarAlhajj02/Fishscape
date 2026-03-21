class Spawner extends Sprite { // general spawner class to organize phases of other spawners

    // The game is a loop of respective spawning of fish (Food), then algae (Enemy), then baits (Ball)

    constructor() {
        super();
        this.phase = 0;
        this.frames = 0;
    }

    handleTiming() {
        if (this.frames == 1) {
            this.phase = 1;
        }
        else if (this.frames == 100) {
            this.phase = 2;
        }
        else if (this.frames == 700) {
            this.phase = 3;
        }
        else {
            this.phase = 0;
        }
    }

    foodSpawner(sprites) {
        const fsp = new FoodSpawner();
        sprites.push(fsp);
    }

    enemySpawner(sprites) {
        const esp = new EnemySpawner(150);
        sprites.push(esp);
    }

    ballSpawner(sprites) {
        const bsp = new BallSpawner();
        sprites.push(bsp);
    }

    generalSpawner(sprites) {
        this.handleTiming();
        switch (this.phase) {
            case 1:
                this.foodSpawner(sprites);
                break;
            case 2:
                this.enemySpawner(sprites);
                break;
            case 3:
                this.ballSpawner(sprites);
                break;
            default:
                break;
        }
    }

    update(sprites) {
        if (this.frames == 870) {
            this.frames = 0;
        }
        this.frames++;
        this.generalSpawner(sprites);
    }

}