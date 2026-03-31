class AudioSystem {
    constructor() {
        this.audioContext = null;
        this.initAudio();
    }
    
    initAudio() {
        // Wait for user interaction to start audio context
        document.addEventListener('click', () => {
            if (!this.audioContext) {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            }
        }, { once: true });
    }
    
    playClick() {
        this.playTone(440, 0.1); // A4 note, short
    }
    
    playWin() {
        this.playTone(523, 0.3); // C5 note, longer
    }
    
    playDraw() {
        this.playTone(392, 0.2); // G4 note, neutral
    }
    
    playTone(frequency, duration) {
        if (!this.audioContext || this.audioContext.state === 'suspended') return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = 'sine'; // Soft tone for minimalist
        
        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }
}