# 🦙 LLAMA GAME - Juego Pixel Art 🦙

Un divertido juego de llamas creado con React, Node.js y SQLite3.

## 🎮 Descripción del Juego
Ayuda a la llama a evitar los cactus saltando. Usa ESPACIO o FLECHA ARRIBA para saltar y consigue la mayor puntuación posible.

## 🛠️ Tecnologías Utilizadas
- **Frontend**: React + Vite + Canvas HTML5
- **Backend**: Node.js + Express + SQLite3
- **Estilos**: CSS3 con diseño responsivo

## 📁 Estructura del Proyecto
```
llama-game/
├── FrontEnd/          # Aplicación React del juego
│   ├── src/
│   │   ├── Components/
│   │   │   ├── Game/     # Componentes del juego
│   │   │   └── Global/   # Componentes globales
│   │   └── main.jsx
│   └── package.json
└── BackEnd/           # API del servidor
    ├── Server/
    │   └── llama_game.db  # Base de datos SQLite
    └── package.json
```

## 🚀 Instalación y Ejecución

### Frontend (Juego)
```shell
cd FrontEnd
npm install
npm run dev
```

### Backend (API)
```shell
cd BackEnd
npm install
npm run dev
```

## 🎯 Características del Juego
- ✨ Sprites pixel art únicos
- 🎮 Controles intuitivos
- 📊 Sistema de puntuación
- 🎨 Diseño responsivo
- 🌵 Obstáculos dinámicos