class EnemySpawner extends Sprite { //class to spawn five top and five bottom enemies parallel

    // the two vertical enemies allow for narrow entry for the shark, and they are randomized

    constructor(sharkEntry) {
        super();
        this.sharkEntry = sharkEntry;
        this.gap = sharkEntry * 1.5;
        this.cooldown = 0;
        this.delay = 100;
        this.topcount = 0;
        this.bottomcount = 0;
    }

    spawnTopEnemy(sprites, x, y) {
        if (this.topcount < 5) {
            const topEnemy = new Enemy(
                canvas.width,
                40,
                y,
                x,
                5,
                'green'
            );
            sprites.push(topEnemy);
            this.topcount++;
        }
    }

    spawnBottomEnemy(sprites, x, y) {
        if (this.bottomcount < 5) {
            const bottomEnemyY = x + this.gap;
            const bottomEnemyHeight = canvas.height - bottomEnemyY;
            const bottomEnemy = new Enemy(
                canvas.width,
                bottomEnemyY,
                y,
                bottomEnemyHeight,
                5,
                'green'
            );
            sprites.push(bottomEnemy);
            this.bottomcount++;
        }
    }

    spawnEnemies(sprites) {

        const topEnemyHeight = Math.random() * (canvas.height - this.gap - 50);
        const enemyWidth = Math.random() * 100 + 50;

        if (this.cooldown > 0) {
            this.cooldown--;
            return;
        }

        this.spawnTopEnemy(sprites, topEnemyHeight, enemyWidth);
        this.spawnBottomEnemy(sprites, topEnemyHeight, enemyWidth);

        this.cooldown = this.delay;
    }

    update(sprites) {
        this.spawnEnemies(sprites);
    }
}


