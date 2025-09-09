const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const mqtt = require('mqtt');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// MQTT setup
const mqttClient = mqtt.connect('mqtt://broker.hivemq.com');
mqttClient.on('connect', () => {
  mqttClient.subscribe('your/topic');
});

mqttClient.on('message', (topic, message) => {
  const data = JSON.parse(message.toString());
  io.emit('mqtt-data', data); // Send to all connected clients
});

// Serve frontend
app.use(express.static('public'));

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

