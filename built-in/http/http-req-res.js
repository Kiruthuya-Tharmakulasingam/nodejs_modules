const http = require("http");
const PORT = 3000;

const users = require("./users.js");

const server = http.createServer((req, res) => {
  console.log(`Received for: ${req.url}`);

  if (req.url === "/") {
    if (req.method === "GET") {
      res.writeHead(200, { "content-type": "text/plain" });
      res.end("This is GET method");
    } else {
      res.writeHead(405, { "content-type": "text/plain" });
      res.end("This method is NOT found");
    }
  } else if (req.url === "/user") {
    if (req.method === "GET") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(users));
    } else {
      res.writeHead(405, { "content-type": "text/plain" });
      res.end("This method is NOT found");
    }
  } else {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("This method is NOT found");
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
