const http = require("http"); // Core module to create HTTP server
const handlerreqst = require("./Route");
// File system module to handle file operations
// THIS WILL CREATE THE SERVER AND WE CAN SAY THIS IS SINGLE THREAD
const servers = http.createServer(handlerreqst);

// console.log(handlerreqst.someText);
// SERVER START — the event loop listens on port 9000 for incoming requests
servers.listen(3000, () => {
  console.log("We Are Rolling");
});
