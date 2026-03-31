// Main game initialization
class TicTacToeGame {
    constructor() {
        this.gameState = new GameState();
        this.audioSystem = new AudioSystem();
        this.uiSystem = new UISystem(document.getElementById('score'), document.getElementById('message'), document.getElementById('reset-btn'));
        this.inputSystem = new InputSystem(this.gameState, this.audioSystem, this.uiSystem);
        this.gameLogic = new GameLogic(this.gameState, this.audioSystem, this.uiSystem);
        
        this.phaserConfig = {
            type: Phaser.AUTO,
            width: 300,
            height: 300,
            parent: 'phaser-container',
            backgroundColor: '#FFFFFF',
            resolution: window.devicePixelRatio || 1, // For crisp rendering on high-DPI
            scene: {
                preload: this.preload.bind(this),
                create: this.create.bind(this),
                update: this.update.bind(this)
            },
            scale: {
                mode: Phaser.Scale.FIT,
                autoCenter: Phaser.Scale.CENTER_BOTH
            }
        };
        
        try {
            this.game = new Phaser.Game(this.phaserConfig);
            window.gameInstance = this; // Global reference for reset
        } catch (error) {
            console.error('Phaser initialization failed:', error);
            document.getElementById('message').textContent = 'Error loading game. Please refresh.';
        }
    }
    
    preload() {
        // No assets to preload - procedural graphics
    }
    
    create() {
        // Explicit white background to prevent rendering issues
        const bg = this.add.rectangle(150, 150, 300, 300, 0xFFFFFF);
        bg.setDepth(-1); // Behind everything
        
        this.grid = new Grid(this, 300, 300);
        this.add.existing(this.grid);
        
        // Draw initial grid lines with light gray
        this.drawGridLines();
        
        // Setup input - integrate with InputSystem
        this.input.on('pointerdown', (pointer) => {
            const row = Math.floor(pointer.y / 100);
            const col = Math.floor(pointer.x / 100);
            if (row >= 0 && row < 3 && col >= 0 && col < 3) {
                this.inputSystem.processMove(row, col);
                this.gameLogic.processMove(row, col, this.grid);
            }
        });
        
        // Keyboard reset
        this.input.keyboard.on('keydown-R', () => {
            this.reset();
        });
        
        // Initial UI update
        this.uiSystem.updateScore(this.gameState.scores);
        this.uiSystem.showMessage("Player X's turn");
        
        // Reset event listener
        document.addEventListener('resetGame', () => {
            this.reset();
        });
    }
    
    update() {
        // Game loop - minimal, as logic is event-driven
    }
    
    drawGridLines() {
        const graphics = this.add.graphics();
        graphics.lineStyle(2, 0x888888, 1); // Light gray lines for better visibility
        
        // Vertical lines
        for (let i = 1; i < 3; i++) {
            graphics.moveTo(i * 100, 0);
            graphics.lineTo(i * 100, 300);
        }
        
        // Horizontal lines
        for (let i = 1; i < 3; i++) {
            graphics.moveTo(0, i * 100);
            graphics.lineTo(300, i * 100);
        }
        
        graphics.strokePath();
    }
    
    reset() {
        this.gameLogic.resetGame();
        this.grid.clearSymbols();
        this.uiSystem.updateScore(this.gameState.scores);
        this.uiSystem.showMessage("Player X's turn");
    }
}

// Global init
window.addEventListener('load', () => {
    if (typeof Phaser === 'undefined') {
        document.body.innerHTML = '<div style="text-align:center;padding:50px;">Error: Game library failed to load. Please check internet connection and refresh.</div>';
        return;
    }
    new TicTacToeGame();
});