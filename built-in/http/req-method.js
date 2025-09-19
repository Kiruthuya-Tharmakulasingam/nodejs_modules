// const http = require("http");
// const PORT = 8000;

// const server = http.createServer((req, res) => {
//   console.log(`Request received for: ${req.method}`);

//   const user = {
//     id: 1,
//     name: "Kiru",
//     email: "uki.kiru@gmail.com",
//   };
//   if (req.method === "POST") {
//     res.writeHead(200, { "Content-Type": "text/plain" });
//     res.end("This is POST method");
//   } else if (req.method === "GET") {
//     res.writeHead(200, { "Content-Type": "text/plain" });
//     res.end("This is GET method");
//   } else if (req.method === "PUT") {
//     res.writeHead(200, { "Content-Type": "text/plain" });
//     res.end("This is PUT method");
//   } else if (req.method === "DELETE") {
//     res.writeHead(200, { "Content-Type": "text/plain" });
//     res.end("This is DELETE method");
//   } else {
//     res.writeHead(405, { "Content-Type": "text/plain" });
//     res.end("This is UNKNOWN route");
//   }
// });

// server.listen(PORT, () => {
//   console.log(`JSON Server is running on http://localhost:${PORT}`);
// });

const http = require("http");
const PORT = 3000;

const server = http.createServer((req, res) => {
  console.log(`Request received for: ${req.method}`);

  // Basic routing by checking the METHOD
  if (req.method === "GET") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("This is a GET request!");
  } else if (req.method === "POST") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("This is a POST request!");
  } else if (req.method === "PUT") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("This is a PUT request!");
  } else if (req.method === "DELETE") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("This is a DELETE request!");
  } else {
    // Handle any other method
    res.writeHead(405, { "Content-Type": "text/plain" }); // 405 = Method Not Allowed
    res.end("This method is not supported!");
  }
});

server.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});
