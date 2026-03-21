# Fishscape

A fun, browser-based 2D JavaScript game set in the ocean — swim as a fish, collect food, dodge enemies, and survive as long as you can!

---

## About the Game

**Fishscape** is a canvas-based JavaScript game where you control a fish navigating through a marine environment. Avoid sharks and other threats, collect food to score points, and manage your lives and timer to stay alive as long as possible.

---

## Project Structure

```
Fishscape/
├── index.html          # Entry point — loads the canvas and all scripts
├── images/             # Game sprites and visual assets
├── sounds/             # Audio files for game events
└── js/
    ├── sprite.js       # Sprite rendering logic
    ├── game.js         # Core game loop and initialization
    ├── background.js   # Background rendering
    ├── fish.js         # Player fish logic and movement
    ├── score.js        # Score tracking and display
    ├── lives.js        # Lives system
    ├── timer.js        # Game timer
    ├── food.js         # Food item logic
    ├── foodSpawner.js  # Food spawning system
    ├── Enemy.js        # Enemy entity (shark/threats)
    ├── enemySpawner.js # Enemy spawning system
    ├── Ball.js         # Ball/obstacle entity
    ├── BallSpawner.js  # Ball spawning system
    ├── spawner.js      # General spawner base/utility
    ├── logic.js        # Game logic and collision detection
    ├── Menu.js         # Menu screen
    └── myCode.js       # Main entry / game start
```

---

## Getting Started

No build tools or dependencies required — this is a pure HTML/CSS/JavaScript project.

### Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/OmarAlhajj02/Fishscape.git
   cd Fishscape
   ```

2. **Open the game:**
   Simply open `index.html` in your browser:
   ```bash
   open index.html
   # or double-click index.html in your file explorer
   ```

---

## How to Play

- **Control your fish** to navigate the ocean environment
- **Collect food** to increase your score
- **Avoid enemies** (sharks and other threats) — getting hit costs a life
- **Watch your timer and lives** — the game ends when you run out of lives or time
- Survive as long as possible and beat your high score!

---

## Technologies Used

- **HTML5 Canvas** — game rendering
- **Vanilla JavaScript** — all game logic, no frameworks
- **CSS** — minimal styling (blue ocean background)

---


## Author

**OmarAlhajj02** — [GitHub Profile](https://github.com/OmarAlhajj02)
