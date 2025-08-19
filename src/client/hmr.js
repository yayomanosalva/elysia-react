// src/client/hmr.js
const ws = new WebSocket('ws://localhost:3001');

ws.onmessage = (e) => {
  if (e.data === 'reload') window.location.reload();
};