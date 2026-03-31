class InputSystem {
    constructor(gameState, audioSystem, uiSystem) {
        this.gameState = gameState;
        this.audioSystem = audioSystem;
        this.uiSystem = uiSystem;
    }
    
    processMove(row, col) {
        if (this.gameState.gameOver) return;
        
        if (this.gameState.placeSymbol(row, col)) {
            this.audioSystem.playClick();
            this.gameState.switchPlayer();
            this.uiSystem.showMessage(`Player ${this.gameState.currentPlayer}'s turn`);
        }
    }
}