// Battlefront - Escena base con PixiJS (MVP) - Versión Refactorizada

import { GameManager } from './managers/GameManager.js';

let gameManager = null;

document.getElementById('start-game-btn').addEventListener('click', () => {
    document.getElementById('lobby-screen').classList.add('d-none');
    document.getElementById('game-screen').classList.remove('d-none');
    iniciarPixiScene();
});

function iniciarPixiScene() {
    // Limpiar instancia anterior si existe
    if (gameManager) {
        gameManager.destroy();
    }
    
    // Crear nueva instancia del juego
    gameManager = new GameManager();
    gameManager.initialize();
} 