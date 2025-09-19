const net = require('net');

// 1. Create server
const server = net.createServer(socket => {
  console.log('Client connected');

  // 2. Data received
  socket.on('data', data => {
    console.log('Received:', data.toString());
  });

  // 3. Write to client
  socket.write('Hello Client');

  // 4. Client disconnected
  socket.on('end', () => {
    console.log('Client disconnected');
  });
});

// 5. Server listen
server.listen(3000, () => {
  console.log('Server listening on port 3000');
});