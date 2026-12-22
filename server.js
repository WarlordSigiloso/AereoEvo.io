const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const app = express();
const servidor = http.createServer(app);
const io = new Server(servidor);

app.use(express.static(__dirname));

let jugadores = {};
let comidas = [];
let objetos = [];
let portales = [];

for(let i = 0; i < 80; i++) {
    comidas.push({
        x: Math.random() * 1200,
        y: Math.random() * 700,
        tamaño: 8
    });
}

io.on('connection', (socket) => {
    console.log('Un jugador se conectó:', socket.id);

    socket.on('mover', (datosJugador) => {
        jugadores[socket.id] = datosJugador;
        io.emit('jugadores', jugadores);
        io.emit('comidas', comidas);
        io.emit('objetos', objetos);
        io.emit('portales', portales);
    });

    socket.on('disconnect', () => {
        delete jugadores[socket.id];
        io.emit('jugadores', jugadores);
        console.log('Un jugador se desconectó:', socket.id);
    });
});

// ✅ ESTA LÍNEA ES LA MÁS IMPORTANTE PARA RENDER
const PUERTO = process.env.PORT || 3000;
servidor.listen(PUERTO);
