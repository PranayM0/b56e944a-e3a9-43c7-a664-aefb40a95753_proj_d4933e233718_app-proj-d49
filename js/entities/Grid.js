class Grid extends Phaser.GameObjects.Container {
    constructor(scene, width, height) {
        super(scene, 0, 0);
        this.width = width;
        this.height = height;
        this.cellWidth = width / 3;
        this.cellHeight = height / 3;
        this.symbols = []; // Array of Symbol instances
        
        scene.add.existing(this);
    }
    
    getCellCoords(row, col) {
        const x = col * this.cellWidth + this.cellWidth / 2;
        const y = row * this.cellHeight + this.cellHeight / 2;
        return { x, y };
    }
    
    placeSymbol(row, col, player) {
        const index = row * 3 + col;
        if (this.symbols[index]) return; // Already placed
        
        const coords = this.getCellCoords(row, col);
        const symbol = new Symbol(this.scene, coords.x, coords.y, player);
        this.add(symbol);
        this.symbols[index] = symbol;
        
        // Fade-in animation
        symbol.setAlpha(0);
        this.scene.tweens.add({
            targets: symbol,
            alpha: 1,
            duration: 200,
            ease: 'Power2'
        });
    }
    
    highlightWin(winner) {
        // Brief scale animation on all symbols of winner
        this.symbols.forEach((symbol, index) => {
            if (symbol && symbol.player === winner) {
                this.scene.tweens.add({
                    targets: symbol,
                    scale: 1.2,
                    duration: 300,
                    yoyo: true,
                    repeat: 1
                });
            }
        });
    }
    
    clearSymbols() {
        this.symbols.forEach(symbol => symbol?.destroy());
        this.symbols = [];
    }
}