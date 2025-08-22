// //FIRST TASK COMPLETED TO WHENEVER I REFRESH THE SERVER THAT WOULD BE LOG ALWAYS STORE IN THE TXT FILE
// const file = require('fs');
// const http = require('http');

// 🔁 The Event Loop is a waiter at a restaurant:
// 👨‍🍳 Your createServer function is the kitchen staff.

// 🧑‍💻 You (the client/browser) place an order (HTTP request).

// 🛎️ The Event Loop (waiter) listens for orders (events like HTTP requests).

// 📝 When it gets an order, it passes it to the kitchen (your (req, res) callback).

// 🍽️ The kitchen prepares the response (res.write(), res.end()), and the waiter serves it.

// const http = require('http')
// // const rahul = require("./Server");

//TASK 1 CREATE SIMPLE SERVER WITH REQ AND RESPONCE WITHIN HTMLFORMAT

// const http = require("http");
// const task = http.createServer((req, res) => {
//   const log = `This is Method : ${req.method}\n`;
//   res.setHeader("Content-Type", "text/html");
//   res.write(`<html><h1>${log}</h1></html>`);
//   res.end();
// });
// task.listen(8080, () => {
//   console.log("Server running on http://localhost:8080");
// });

//WITH MODULE FUNCTION EXPORT FROM ANOTHER AND EXCUTED INSIDE THE SERVER AS CALLBACK REQUEST
// const http = require('http')

// const server = http.createServer((req,res)=>{
//    const fun = rahul('hii my server is running')
//    res.write(fun)
//      console.log(req)
//      res.end()

// })

// server.listen(8080)
// const fs = require('fs')
// const http = require('http')

// const server = http.createServer((req,res)=>{
//   const log = `I am HTTP Method : ${req.method}`
//   fs.appendFile('deep.txt',log,`<br>`,()=>{
//     res.write(log)
//     res.end()
//   })
// })
// server.listen(3000)

// const http = require('http');
// const ek = require('./task');

// const server = http.createServer((req,res)=>{
// const log = `this is my method : ${req.method}`

// res.setHeader("Content-Type", "text/html");
// res.write(`<html><h1>${log}</h1></html>`)
// res.end()
// })

// server.listen(3000,()=>
//   console.log(ek('Server Is Running')))

//1.CREATE SIMPLE SERVER 

const http = require("http");

const serverss = http.createServer((req,res)=>{
console.log(req)
})
serverss.listen(4000)

//CREATE SERVER WITH HTTP REQ AND RES EXECUTION 

const http = require("http");
const file = require('fs')

const simpleserverS = http.createServer((req,res)=>{
  const log = `s${req.method}`

  res.setHeader('Content-Type','test/html')
  res.write(`${log}`)
  res.end()
})
server.listen(3000)


//2.CREARE SERVER WITH ROUTES HTTP REQ AND RESPONCE AND DEFUAL FORM SUBBMISION WITH STATIC NAME 

const server = http.createServer((req, res) => {
  const method = req.method;
  const url = req.url;
  if (url === "/") {
    res.write(`<html><body>
      <form action="/create-users" method="POST">
      <input type="text" name="users">
      <button type="submit">HALO</button>
      </form>
      </body></html>`);
      return res.end()
  } 
   if (url === "/create-users" && method === "POST") {
    file.writeFile('jadu.txt', 'deep');
    res.statusCode = 302; // redirect
    res.setHeader('Location', '/test');
    return res.end();
  }
});
server.listen(3000);

//3.CREARE SERVER WITH ROUTES HTTP REQ AND RESPONCE AND DEFUAL FORM SUBBMISION WITH STREAMS CHUNK AND BUFFER AND DAYMICALYY STORE THE DATA WITH NODE ARCITACTIRE EXPLNSTION 

const http = require('http'); // Core module to create HTTP server
const fs = require('fs');     // File system module to handle file operations

// THIS WILL CREATE THE SERVER AND WE CAN SAY THIS IS SINGLE THREAD 
const servers = http.createServer((req, res) => {
    const method = req.method;  // Get HTTP method (e.g., GET, POST)
    const Url = req.url;        // Get request URL

    // ========== PHASE 1: SIMPLE ROUTE FOR GET METHOD ==========
    if (Url === '/') {
        // Event loop executes this non-blocking I/O
        res.write(`<html><h1>Enter User Name </h1></html>`);
        res.write(`<html><form action="/create-users" method="POST">
            <input type="text" name="username">
            <button type="submit">SEND</button>
        </form></html>`);
        return res.end(); // Ends the response stream here
    }

    // ========== PHASE 2: ROUTE TO HANDLE FORM POST REQUEST ==========
    if (Url === '/create-users' && method === 'POST') {
        const body = [];

        // FIRST CALLBACK — 'data' event: Node.js uses event-driven architecture.
        // Incoming chunks are handled via the event loop and added to the array.
        req.on('data', (chunk) => {
            console.log(chunk); // Buffer data chunks
            body.push(chunk);   // Pushed into array for later parsing
        });

        // SECOND CALLBACK — 'end' event: All data received, ready to process
        return req.on('end', () => {
            // Buffer.concat used to join all chunks into one buffer
            const parsedBody = Buffer.concat(body).toString(); // Converts buffer to string
            const message = parsedBody.split('=')[1]; // Extracts value from form input
            console.log(message); // Logs raw parsed data

            // THIRD CALLBACK — fs.writeFile is asynchronous, and runs in thread pool
            fs.writeFile('task.txt', message, () => {
                // This callback runs after file is written (offloaded to libuv thread pool)
                res.statusCode = 302; // Redirect status
                res.setHeader("Location", "/"); // Response header for redirection
                return res.end(); // Finish response
            });
        });
    }
});

// SERVER START — the event loop listens on port 9000 for incoming requests
servers.listen(9000, () => {
    console.log('server is Running');
});

