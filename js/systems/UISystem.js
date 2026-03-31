class UISystem {
    constructor(scoreEl, messageEl, resetBtn) {
        this.scoreEl = scoreEl;
        this.messageEl = messageEl;
        this.resetBtn = resetBtn;
        
        this.resetBtn.addEventListener('click', () => {
            window.dispatchEvent(new CustomEvent('resetGame'));
        });
    }
    
    updateScore(scores) {
        this.scoreEl.textContent = `Player X: ${scores.x} | Player O: ${scores.o}`;
    }
    
    showMessage(text) {
        this.messageEl.textContent = text;
    }
}