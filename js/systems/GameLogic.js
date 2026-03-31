class GameLogic {
    constructor(gameState, audioSystem, uiSystem) {
        this.gameState = gameState;
        this.audioSystem = audioSystem;
        this.uiSystem = uiSystem;
    }
    
    processMove(row, col, grid) {
        const placed = this.gameState.board[row][col];
        if (!placed) return;
        
        grid.placeSymbol(row, col, placed);
        
        const winner = this.gameState.checkWin();
        if (winner) {
            this.gameState.gameOver = true;
            this.gameState.winner = winner;
            this.gameState.updateScores(winner);
            this.uiSystem.updateScore(this.gameState.scores);
            this.uiSystem.showMessage(`Player ${winner} wins!`);
            this.audioSystem.playWin();
            grid.highlightWin(winner);
        } else if (this.gameState.isDraw()) {
            this.gameState.gameOver = true;
            this.uiSystem.showMessage('It\'s a draw!');
            this.audioSystem.playDraw();
        } else {
            this.uiSystem.showMessage(`Player ${this.gameState.currentPlayer}'s turn`);
        }
    }
    
    resetGame() {
        this.gameState.resetGame();
        this.uiSystem.updateScore(this.gameState.scores);
        this.uiSystem.showMessage(`Player ${this.gameState.currentPlayer}'s turn`);
        this.audioSystem.playClick(); // Subtle reset sound
    }
}