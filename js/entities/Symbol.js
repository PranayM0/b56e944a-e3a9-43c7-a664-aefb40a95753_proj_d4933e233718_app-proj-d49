class Symbol extends Phaser.GameObjects.Text {
    constructor(scene, x, y, player) {
        const size = 80;
        const style = {
            fontSize: `${size}px`,
            fontFamily: 'Helvetica Neue, Arial, sans-serif',
            fontWeight: 'bold',
            color: '#000000',
            align: 'center',
            stroke: '#000000', // Subtle stroke for better visibility against white
            strokeThickness: 1
        };
        
        super(scene, x, y, player, style);
        this.player = player;
        this.setOrigin(0.5);
        this.setDepth(1); // Above grid lines
    }
}