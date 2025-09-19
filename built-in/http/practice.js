const http = require("http");

const PORT = 3000;

const users = require("./users.js");

const server = http.createServer((req, res) => {
  console.log(`Request for: ${req.url}`);

  if (req.url === "/") {
    if (req.method === "GET") {
      res.writeHead(200, { "content-type": "text/plain" });
      res.end("This is GET method");
    } else {
      res.writeHead(405, { "content-type": "text/plain" });
      res.end("Method is not found");
    }
  } else if (req.url === "/about") {
    if (req.method === "POST") {
      res.writeHead(200, { "content-type": "text/plain" });
      res.end("This is POST method");
    } else {
      res.writeHead(405, { "content-type": "text/plain" });
      res.end("Method is not found");
    }
  } else if (req.url === "/product") {
    if (req.method === "PUT") {
      res.writeHead(200, { "content-type": "text/plain" });
      res.end("This is PUT method");
    } else {
      res.writeHead(405, { "content-type": "text/plain" });
      res.end("Method is not found");
    }
  } else if (req.url === "/users") {
    if (req.method === "DELETE") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(users));
    } else {
      res.writeHead(405, { "content-type": "text/plain" });
      res.end("Method is not found");
    }
  } else {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("Page NOT found");
  }
});
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
