class Menu extends Sprite { // Class For The Menu Screen Prior To The Game Starting

    // Menu Constructor
    constructor(game) {
        super();
        this.game = game;
        this.currentScreen = 'main';
        this.handleClick();
    }

    // Draw The Instructions Helper Function
    drawInstructions(ctx) {
        const instructions = `
        In Fishscape, the goal is to keep your shark alive:
        - A shark has three lives. Each collision with green algae or pink/purple bait reduces the count by one.
        - If you lose all lives, the game restarts automatically at any key press.
        - Eating smaller fish increases your score by one point per fish and makes the shark faster and more energized.
        
        Keys to control the game:
        - p: Pause the game
        - c: Continue the game
        - r: Restart the game
        `;

        const lines = instructions.trim().split('\n');
        const startX = 200;
        let startY = 200;
        const lineHeight = 30;
        ctx.font = '20px Arial';
        ctx.fillStyle = 'black';
        ctx.textAlign = 'left';
        lines.forEach(line => {
            ctx.fillText(line.trim(), startX, startY);
            startY += lineHeight;
        });
    }


    // Draw One Button Helper Function
    drawButton(ctx, text, y) {
        // Draw the background of the button
        ctx.fillStyle = 'white';
        ctx.fillRect(575, y, 200, 50);
        // Draw the border of the button
        ctx.strokeStyle = 'blue';
        ctx.lineWidth = 3;
        ctx.strokeRect(575, y, 200, 50);
        // Draw the text inside the button
        ctx.font = '24px Arial';
        ctx.fillStyle = 'blue';
        ctx.textAlign = 'center';
        ctx.fillText(text, 675, y + 35);
    }

    // Draw Menu Pages 
    draw(ctx) {
        if (this.currentScreen === 'main') { // Draw Main Page Buttons
            this.drawButton(ctx, "Let's Play!", 300);
            this.drawButton(ctx, "How To Play?", 375);
            ctx.fillText("Welcome To Fishscape!", 675, 200);
            ctx.fillText("By Omar Alhajj", 675, 250);
        } else if (this.currentScreen === 'playOptions') { // Draw Play Options Page Buttons
            this.drawButton(ctx, "Start Game", 300);
            this.drawButton(ctx, "Go Back", 375);
            ctx.fillText("Let's Play!", 675, 250);
        } else if (this.currentScreen === 'howToPlay') { // Draw Instructions Page Text And Button
            this.drawInstructions(ctx);
            this.drawButton(ctx, "Go Back", 500);
            ctx.fillText("How To Play?", 270, 150);
        }
    }

    // Event listeners For Buttons By Checking Cursor Coordinates
    checkClick(x, y) {
        if (this.currentScreen === 'main') {
            if (x >= 575 && x <= 775) {
                if (y >= 300 && y <= 350) {
                    this.currentScreen = 'playOptions'; // Show The Play Options Page
                } else if (y >= 375 && y <= 425) {
                    this.currentScreen = 'howToPlay'; // Show The Instructions Page
                }
            }
        } else if (this.currentScreen === 'playOptions') {
            if (x >= 575 && x <= 775) {
                if (y >= 300 && y <= 350) {
                    this.startGame(); // Game Must Start
                } else if (y >= 375 && y <= 425) {
                    this.currentScreen = 'main'; // Show The Main Page
                }
            }
        } else if (this.currentScreen === 'howToPlay') {
            if (x >= 575 && x <= 775 && y >= 500 && y <= 550) {
                this.currentScreen = 'main'; // Show The Main Page
            }
        }
    }

    // Handle The Clicking Of Buttons
    handleClick() {
        canvas.addEventListener("click", (event) => {
            const rect = canvas.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            this.checkClick(x, y);
        });
    }

    startGame() {
        if (this.game instanceof Game) {
            const logic = new Logic(this.game);
            (this.game).addSprite(logic);
        }
    }
}