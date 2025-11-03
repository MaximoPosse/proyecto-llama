import React, { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import './LlamaGame.css';

const LlamaGame = () => {
  const gameRef = useRef(null);

  useEffect(() => {
    // Configuración del juego
    const config = {
      type: Phaser.AUTO,
      width: 800,
      height: 400,
      parent: gameRef.current,
      backgroundColor: '#87CEEB', // Color cielo
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { y: 800 },
          debug: false
        }
      },
      scene: {
        preload: preload,
        create: create,
        update: update
      }
    };

    let game;
    let llama;
    let cursors;
    let score = 0;
    let scoreText;
    let gameOver = false;
    let obstacles;
    let obstacleTimer = 0;

    function preload() {
      // Crear sprite simple de llama usando gráficos
      this.load.image('llama', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==');
      
      // Crear sprite de cactus usando gráficos
      this.load.image('cactus', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==');
    }

    function create() {
      // Crear sprite de llama pixel art mejorado y más detallado
      llama = this.add.graphics();
      
      // Cuerpo principal de la llama (más grande y detallado)
      llama.fillStyle(0xFF6B35); // Color naranja principal
      llama.fillRect(10, 20, 28, 24);
      
      // Cabeza (más grande)
      llama.fillStyle(0xFF6B35);
      llama.fillRect(6, 10, 20, 16);
      
      // Orejas (más largas y detalladas)
      llama.fillStyle(0xFF4500); // Color más oscuro
      llama.fillRect(4, 8, 6, 8);
      llama.fillRect(22, 8, 6, 8);
      
      // Detalles internos de las orejas
      llama.fillStyle(0xFF8C00);
      llama.fillRect(5, 9, 2, 4);
      llama.fillRect(23, 9, 2, 4);
      
      // Ojos (más expresivos)
      llama.fillStyle(0xFFFFFF); // Blanco para el ojo
      llama.fillRect(8, 14, 4, 4);
      llama.fillRect(20, 14, 4, 4);
      
      // Pupilas
      llama.fillStyle(0x000000); // Negro para las pupilas
      llama.fillRect(9, 15, 2, 2);
      llama.fillRect(21, 15, 2, 2);
      
      // Nariz (más grande)
      llama.fillStyle(0x8B4513); // Marrón para la nariz
      llama.fillRect(10, 18, 4, 3);
      
      // Boca sonriente
      llama.fillStyle(0x000000);
      llama.fillRect(9, 21, 6, 1);
      llama.fillRect(8, 22, 1, 1);
      llama.fillRect(15, 22, 1, 1);
      
      // Patas (más robustas)
      llama.fillStyle(0xFF4500);
      llama.fillRect(12, 44, 6, 10);
      llama.fillRect(20, 44, 6, 10);
      llama.fillRect(28, 44, 6, 10);
      
      // Pezuñas
      llama.fillStyle(0x000000);
      llama.fillRect(12, 54, 6, 2);
      llama.fillRect(20, 54, 6, 2);
      llama.fillRect(28, 54, 6, 2);
      
      // Cola (más peluda)
      llama.fillStyle(0xFF4500);
      llama.fillRect(38, 24, 8, 6);
      
      // Detalles del pelaje (más textura)
      llama.fillStyle(0xFF8C00); // Naranja más claro
      llama.fillRect(8, 22, 3, 3);
      llama.fillRect(16, 24, 3, 3);
      llama.fillRect(24, 22, 3, 3);
      llama.fillRect(12, 28, 2, 2);
      llama.fillRect(20, 30, 2, 2);
      
      // Cuello más definido
      llama.fillStyle(0xFF8C00);
      llama.fillRect(12, 26, 8, 4);
      
      llama.x = 100;
      llama.y = 300;
      
      // Añadir física a la llama
      this.physics.add.existing(llama);
      llama.body.setCollideWorldBounds(true);
      llama.body.setSize(40, 50); // Ajustar tamaño para la llama más grande

      // Crear grupo de obstáculos
      obstacles = this.physics.add.group();

      // Controles
      cursors = this.input.keyboard.createCursorKeys();
      
      // También permitir espacio para saltar
      this.input.keyboard.on('keydown-SPACE', () => {
        if (!gameOver && llama.body.touching.down) {
          llama.body.setVelocityY(-500);
        }
      });

      // Texto de puntuación
      scoreText = this.add.text(16, 16, 'Puntuación: 0', {
        fontSize: '32px',
        fill: '#000'
      });

      // Texto de instrucciones
      this.add.text(16, 50, 'Presiona ESPACIO o FLECHA ARRIBA para saltar', {
        fontSize: '16px',
        fill: '#000'
      });
    }

    function update() {
      if (gameOver) {
        return;
      }

      // Saltar con flecha arriba
      if (cursors.up.isDown && llama.body.touching.down) {
        llama.body.setVelocityY(-500);
      }

      // Crear obstáculos
      obstacleTimer += 1;
      if (obstacleTimer > 120) { // Cada 2 segundos aproximadamente
        obstacleTimer = 0;
        createObstacle.call(this);
      }

      // Mover obstáculos y detectar colisiones
      obstacles.children.entries.forEach(obstacle => {
        obstacle.x -= 4; // Velocidad de movimiento
        
        // Eliminar obstáculos que salen de pantalla
        if (obstacle.x < -50) {
          obstacle.destroy();
          score += 10;
          scoreText.setText('Puntuación: ' + score);
        }
        
        // Detectar colisión
        if (this.physics.overlap(llama, obstacle)) {
          gameOver = true;
          
          // Crear overlay semi-transparente
          const overlay = this.add.rectangle(400, 200, 800, 400, 0x000000, 0.7);
          
          // Mensaje principal de Game Over
          const gameOverText = this.add.text(400, 150, '¡GAME OVER!', {
            fontSize: '64px',
            fill: '#FF0000',
            stroke: '#000000',
            strokeThickness: 4,
            fontStyle: 'bold'
          }).setOrigin(0.5);
          
          // Puntuación final
          const finalScoreText = this.add.text(400, 200, `Puntuación Final: ${score}`, {
            fontSize: '32px',
            fill: '#FFFFFF',
            stroke: '#000000',
            strokeThickness: 2
          }).setOrigin(0.5);
          
          // Mensaje de reinicio
          const restartText = this.add.text(400, 250, 'Presiona ESPACIO para reiniciar', {
            fontSize: '24px',
            fill: '#FFFF00',
            stroke: '#000000',
            strokeThickness: 2
          }).setOrigin(0.5);
          
          // Agregar animación de parpadeo al texto de reinicio
          this.tweens.add({
            targets: restartText,
            alpha: 0.3,
            duration: 1000,
            yoyo: true,
            repeat: -1
          });
          
          // Permitir reinicio con espacio
          this.input.keyboard.off('keydown-SPACE');
          this.input.keyboard.on('keydown-SPACE', () => {
            this.scene.restart();
          });
        }
      });
    }

    function createObstacle() {
      // Crear cactus pixel art más alto y detallado
      const cactus = this.add.graphics();
      
      // Cuerpo principal del cactus (más alto - 80px en lugar de 60px)
      cactus.fillStyle(0x228B22); // Verde
      cactus.fillRect(8, 0, 16, 80);
      
      // Brazos del cactus (más largos)
      cactus.fillStyle(0x228B22);
      cactus.fillRect(0, 25, 10, 20);
      cactus.fillRect(24, 35, 10, 20);
      
      // Segundo nivel de brazos (más desafiante)
      cactus.fillStyle(0x228B22);
      cactus.fillRect(2, 15, 8, 12);
      cactus.fillRect(26, 45, 8, 12);
      
      // Detalles y espinas (más espinas para mayor detalle)
      cactus.fillStyle(0x006400); // Verde más oscuro
      cactus.fillRect(10, 15, 4, 4);
      cactus.fillRect(18, 20, 4, 4);
      cactus.fillRect(12, 30, 4, 4);
      cactus.fillRect(20, 40, 4, 4);
      cactus.fillRect(14, 50, 4, 4);
      cactus.fillRect(16, 60, 4, 4);
      
      // Espinas pequeñas (más espinas)
      cactus.fillStyle(0x000000); // Negro para espinas
      cactus.fillRect(6, 8, 2, 2);
      cactus.fillRect(22, 12, 2, 2);
      cactus.fillRect(4, 30, 2, 2);
      cactus.fillRect(26, 45, 2, 2);
      cactus.fillRect(8, 55, 2, 2);
      cactus.fillRect(24, 65, 2, 2);
      cactus.fillRect(12, 70, 2, 2);
      cactus.fillRect(18, 75, 2, 2);
      
      // Base del cactus (más ancha)
      cactus.fillStyle(0x006400);
      cactus.fillRect(6, 78, 20, 4);
      
      cactus.x = 800;
      cactus.y = 320; // Ajustar posición para el cactus más alto
      
      this.physics.add.existing(cactus);
      cactus.body.setSize(24, 80); // Ajustar tamaño de colisión
      
      obstacles.add(cactus);
    }

    // Crear instancia del juego
    game = new Phaser.Game(config);

    // Cleanup al desmontar el componente
    return () => {
      if (game) {
        game.destroy(true);
      }
    };
  }, []);

  return (
    <div className="llama-game-container">
      <h1>🦙 Juego de la Llama Pixel Art 🦙</h1>
      <div ref={gameRef} className="game-canvas"></div>
      <div className="game-info">
        <p>¡Ayuda a la llama a evitar los cactus!</p>
        <p>Usa ESPACIO o FLECHA ARRIBA para saltar</p>
      </div>
    </div>
  );
};

export default LlamaGame;
