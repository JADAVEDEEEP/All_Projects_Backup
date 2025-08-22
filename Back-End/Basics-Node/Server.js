// //we are importing HTTP core module

// /* GLOBAL CORE IN-BUILT MODULES OF NODE JS
// Module	Description
// fs	File system operations (read/write files)
// http	Build web servers
// https	Secure HTTP server
// url	Parse and format URLs
// path	Work with file and directory paths
// os	Get OS-related info (CPU, memory, etc.)
// events	Event emitter functionality
// util	Utility functions
// crypto	Hashing and encryption
// */
// //we are importing HTTP core module to crearte server
// const http = require('http')
// //tThis function creates an HTTP server that listens for requests and sends responses.
// //lugging your server into the network and saying:
// // "I’m ready. If anyone sends me a request on this port, I’ll respond."

// //Event Loop : that Event Loop is keeps running the execution of this function till we listening the requsts
// const server = http.createServer((res,req)=>{
// console.log(req)
// })
// server.listen(8080)

/*

NODE JS ARCITACTURE USING MY ALL CORE EXCUTON 
🌐 In Summary:
Concept	Used in Your Code
Single-threaded	Yes – main server loop

Event-driven	req.on('data'), req.on('end')

Non-blocking I/O	fs.writeFile()

Thread Pool via libuv	Background file writing

Callback functions	Everywhere: req.on, fs.writeFile
*/

const http = require("http");

const deeprequst = require("./task");


const server = http.createServer(deeprequst)//CALLBACKS
 
server.listen(8000, () => console.log("Server is running"));

// const http = require("http");
// const fs = require("fs");

// const server = http.createServer((req, res) => {
//   if (req.url === "/test" && req.method === "GET") {
//     res.write(`
//       <html>
//         <body>
//           <form action="/message" method="POST">
//             <input type="text" name="message">
//             <button type="submit">SEND</button>
//           </form>
//         </body>
//       </html>
//     `);
//     return res.end();
//   }

//   if (req.url === "/message" && req.method === "POST") {
//     const body = [];
//     req.on("data", chunk => body.push(chunk));
//     req.on("end", () => {
//       fs.writeFileSync("message.txt", Buffer.concat(body).toString().split("=")[1]);
//       res.writeHead(302, { Location: "/test" });
//       res.end();
//     });
//   }
// });

// server.listen(8000, () => console.log("Server running on port 8000"));

// const http = require("http");
// const fs = require("fs");

// const server = http.createServer((req, res) => {
//   if (req.url === "/test" && req.method === "GET") {
//     res.write(`
//       <html>
//         <body>
//           <form action="/message" method="POST">
//             <input type="text" name="message">
//             <button type="submit">SEND</button>
//           </form>
//         </body>
//       </html>
//     `);
//     return res.end();
//   }

//   if (req.url === "/message" && req.method === "POST") {
//     const body = [];
//     req.on("data", chunk => body.push(chunk));
//     req.on("end", () => {
//       fs.writeFileSync("message.txt", Buffer.concat(body).toString().split("=")[1]);
//       res.writeHead(302, { Location: "/test" });
//       res.end();
//     });
//   }
// });

// server.listen(8000, () => console.log("Server running on port 8000"));
