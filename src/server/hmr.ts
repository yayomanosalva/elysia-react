// src/server/hmr.ts
import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 3001 });

wss.on('connection', (ws) => {
    console.log('🔌 Cliente HMR conectado');

    // Observar cambios en archivos
    const watcher = Bun.watch('./src', { recursive: true });
    watcher.on('change', (event) => {
        ws.send(JSON.stringify({ type: 'reload' }));
    });
});