const http = require("http");

// Create a server object
const server = http.createServer((req, res) => {
  console.log(`Request received for: ${req.url}`);

  // 1. Create a JavaScript object (simulating data from a database)
  const user = {
    id: 1,
    name: "Kiru",
    email: "uki.kiru@gmail.com",
  };

  // 2. Set the header to application/json
  // This is the crucial line that makes it JSON for the client
  res.writeHead(200, { "Content-Type": "application/json" });

  // 3. Use JSON.stringify to convert the JavaScript object into a JSON string
  // and send it as the response body.
  res.end(JSON.stringify(user));
});

// Make the server listen on port 3000
server.listen(3000, () => {
  console.log("JSON Server is running on http://localhost:3000");
});