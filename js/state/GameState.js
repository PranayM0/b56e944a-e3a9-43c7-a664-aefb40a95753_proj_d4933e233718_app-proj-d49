class GameState {
    constructor() {
        this.board = Array(3).fill().map(() => Array(3).fill(null)); // 3x3 grid, null = empty
        this.currentPlayer = 'X';
        this.scores = { x: 0, o: 0 };
        this.gameOver = false;
        this.winner = null;
    }
    
    placeSymbol(row, col) {
        if (this.board[row][col] !== null || this.gameOver) return false;
        
        this.board[row][col] = this.currentPlayer;
        return true;
    }
    
    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    }
    
    checkWin() {
        // Rows, columns, diagonals
        const lines = [
            // Rows
            [0,0,1,0,2,0], [1,0,1,1,1,2], [2,0,2,1,2,2],
            // Columns
            [0,0,1,0,2,0], [0,1,1,1,2,1], [0,2,1,2,2,2],
            // Diagonals
            [0,0,1,1,2,2], [0,2,1,1,2,0]
        ];
        
        for (let line of lines) {
            const [r1, c1, r2, c2, r3, c3] = line;
            if (this.board[r1][c1] && 
                this.board[r1][c1] === this.board[r2][c2] && 
                this.board[r1][c1] === this.board[r3][c3]) {
                return this.board[r1][c1];
            }
        }
        return null;
    }
    
    isDraw() {
        return !this.gameOver && this.board.every(row => row.every(cell => cell !== null)) && !this.winner;
    }
    
    resetGame() {
        this.board = Array(3).fill().map(() => Array(3).fill(null));
        this.currentPlayer = 'X';
        this.gameOver = false;
        this.winner = null;
    }
    
    updateScores(winner) {
        if (winner) {
            this.scores[winner.toLowerCase()]++;
        }
    }
}