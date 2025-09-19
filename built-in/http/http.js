// http: hypertext transfer protocol
const http = require('http');

// Create a server object
const server = http.createServer((req, res) => {
  // This function runs every time a request comes in
  console.log(`Request received for: ${req.url}`);

  // Set the response header
  res.writeHead(200, { 'Content-Type': 'text/plain' });

  // Send the response body
  res.end('Hello from your raw Node.js server!');
});

// Make the server listen on port 3000
server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
// Visit http://localhost:3000 and http://localhost:3000/about in your browser.






