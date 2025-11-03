import React, { useEffect, useRef } from 'react';
import './LlamaGame.css';

const LlamaGameSimple = () => {
  const canvasRef = useRef(null);
  const gameStateRef = useRef({
    llama: { x: 100, y: 300, width: 32, height: 32, velocityY: 0 },
    obstacles: [],
    score: 0,
    gameOver: false,
    keys: {}
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const gameState = gameStateRef.current;

    // Configurar canvas
    canvas.width = 800;
    canvas.height = 400;

    // Función para dibujar la llama
    const drawLlama = (x, y) => {
      // Cuerpo principal
      ctx.fillStyle = '#FF6B35';
      ctx.fillRect(x + 8, y + 16, 24, 20);
      
      // Cabeza
      ctx.fillStyle = '#FF6B35';
      ctx.fillRect(x + 4, y + 8, 16, 12);
      
      // Orejas
      ctx.fillStyle = '#FF4500';
      ctx.fillRect(x + 2, y + 6, 4, 6);
      ctx.fillRect(x + 18, y + 6, 4, 6);
      
      // Ojos
      ctx.fillStyle = '#000000';
      ctx.fillRect(x + 6, y + 10, 2, 2);
      ctx.fillRect(x + 12, y + 10, 2, 2);
      
      // Nariz
      ctx.fillStyle = '#000000';
      ctx.fillRect(x + 8, y + 14, 2, 2);
      
      // Patas
      ctx.fillStyle = '#FF4500';
      ctx.fillRect(x + 10, y + 36, 4, 8);
      ctx.fillRect(x + 18, y + 36, 4, 8);
      ctx.fillRect(x + 26, y + 36, 4, 8);
      
      // Cola
      ctx.fillStyle = '#FF4500';
      ctx.fillRect(x + 32, y + 20, 6, 4);
      
      // Detalles del pelaje
      ctx.fillStyle = '#FF8C00';
      ctx.fillRect(x + 6, y + 18, 2, 2);
      ctx.fillRect(x + 14, y + 18, 2, 2);
      ctx.fillRect(x + 22, y + 18, 2, 2);
    };

    // Función para dibujar cactus
    const drawCactus = (x, y) => {
      // Cuerpo principal
      ctx.fillStyle = '#228B22';
      ctx.fillRect(x + 8, y, 16, 60);
      
      // Brazos
      ctx.fillStyle = '#228B22';
      ctx.fillRect(x, y + 20, 8, 16);
      ctx.fillRect(x + 24, y + 30, 8, 16);
      
      // Detalles
      ctx.fillStyle = '#006400';
      ctx.fillRect(x + 10, y + 10, 4, 4);
      ctx.fillRect(x + 18, y + 15, 4, 4);
      ctx.fillRect(x + 12, y + 25, 4, 4);
      ctx.fillRect(x + 20, y + 35, 4, 4);
      
      // Espinas
      ctx.fillStyle = '#000000';
      ctx.fillRect(x + 6, y + 5, 2, 2);
      ctx.fillRect(x + 22, y + 8, 2, 2);
      ctx.fillRect(x + 4, y + 25, 2, 2);
      ctx.fillRect(x + 26, y + 40, 2, 2);
    };

    // Función para detectar colisiones
    const checkCollision = (rect1, rect2) => {
      return rect1.x < rect2.x + rect2.width &&
             rect1.x + rect1.width > rect2.x &&
             rect1.y < rect2.y + rect2.height &&
             rect1.y + rect1.height > rect2.y;
    };

    // Función de actualización del juego
    const update = () => {
      if (gameState.gameOver) return;

      // Gravedad
      gameState.llama.velocityY += 0.8;
      gameState.llama.y += gameState.llama.velocityY;

      // Limitar altura de salto
      if (gameState.llama.y > 300) {
        gameState.llama.y = 300;
        gameState.llama.velocityY = 0;
      }

      // Crear obstáculos
      if (Math.random() < 0.01) {
        gameState.obstacles.push({
          x: 800,
          y: 340,
          width: 32,
          height: 60
        });
      }

      // Mover obstáculos
      gameState.obstacles.forEach((obstacle, index) => {
        obstacle.x -= 4;
        
        // Eliminar obstáculos fuera de pantalla
        if (obstacle.x < -50) {
          gameState.obstacles.splice(index, 1);
          gameState.score += 10;
        }
        
        // Detectar colisión
        if (checkCollision(gameState.llama, obstacle)) {
          gameState.gameOver = true;
        }
      });
    };

    // Función de renderizado
    const render = () => {
      // Limpiar canvas
      ctx.fillStyle = '#87CEEB';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Dibujar suelo
      ctx.fillStyle = '#8B4513';
      ctx.fillRect(0, 350, canvas.width, 50);
      
      // Dibujar llama
      drawLlama(gameState.llama.x, gameState.llama.y);
      
      // Dibujar obstáculos
      gameState.obstacles.forEach(obstacle => {
        drawCactus(obstacle.x, obstacle.y);
      });
      
      // Dibujar puntuación
      ctx.fillStyle = '#000000';
      ctx.font = '32px Arial';
      ctx.fillText(`Puntuación: ${gameState.score}`, 16, 40);
      
      // Dibujar Game Over
      if (gameState.gameOver) {
        ctx.fillStyle = '#FF0000';
        ctx.font = '48px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('¡GAME OVER!', canvas.width / 2, canvas.height / 2);
        ctx.fillStyle = '#000000';
        ctx.font = '24px Arial';
        ctx.fillText('Presiona F5 para reiniciar', canvas.width / 2, canvas.height / 2 + 50);
        ctx.textAlign = 'left';
      }
    };

    // Bucle del juego
    const gameLoop = () => {
      update();
      render();
      requestAnimationFrame(gameLoop);
    };

    // Eventos de teclado
    const handleKeyDown = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        if (!gameState.gameOver && gameState.llama.y >= 300) {
          gameState.llama.velocityY = -15;
        }
      }
    };

    const handleKeyUp = (e) => {
      // Manejar liberación de teclas si es necesario
    };

    // Añadir event listeners
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // Iniciar el juego
    gameLoop();

    // Cleanup
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return (
    <div className="llama-game-container">
      <h1>🦙 Juego de la Llama Pixel Art 🦙</h1>
      <canvas 
        ref={canvasRef} 
        className="game-canvas"
        style={{ border: '4px solid #8B4513', borderRadius: '10px' }}
      ></canvas>
      <div className="game-info">
        <p>¡Ayuda a la llama a evitar los cactus!</p>
        <p>Usa ESPACIO o FLECHA ARRIBA para saltar</p>
      </div>
    </div>
  );
};

export default LlamaGameSimple;

