const http = require("http");
const PORT = 3000;

const user = {
  id: "S001",
  name: "Jeyanthiran",
  age: "28",
};

const server = http.createServer((req, res) => {
  console.log(`Request received for: ${req.url}`);

  // Basic routing by checking the URL
  if (req.url === "/") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("This is home page data");
  } else if (req.url === "/user") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(user));
  } else {
    // Handle 404 - Not Found for any other route
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("Page NOT found");
  }
});

server.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});

// const http = require("http");

// const server = http.createServer((req, res) => {
//   console.log(`Request received for: ${req.url}`);

//   const user = {
//     id: 1,
//     name: "Kiru",
//     email: "uki.kiru@gmail.com",
//   };

//   if (req.url === "/") {
//     res.writeHead(200, { "Content-Type": "text/plain" });
//     res.end("This is home page data");
//   } else if (req.url === "/user") {
//     res.writeHead(200, { "Content-Type": "application/json" });
//     res.end(JSON.stringify(user));
//   } else {
//     res.writeHead(404, { "Content-Type": "text/plain" });
//     res.end("Page NOT found");
//   }
// });

// server.listen(3000, () => {
//   console.log("JSON Server is running on http://localhost:3000");
// });
