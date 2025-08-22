const fs = require("fs");

const handlerreqst = (req, res) => {
  const method = req.method; // Get HTTP method (e.g., GET, POST)
  const Url = req.url; // Get request URL

  // ========== PHASE 1: SIMPLE ROUTE FOR GET METHOD ==========
  if (Url === "/") {
    // Event loop executes this non-blocking I/O
    res.write(`<html><h1>Enter User Name </h1></html>`);
    res.write(`<html><form action="/create-users" method="POST">
            <input type="text" name="username">
            <button type="submit">SEND</button>
        </form></html>`);
    return res.end(); // Ends the response stream here
  }

  // ========== PHASE 2: ROUTE TO HANDLE FORM POST REQUEST ==========
  if (Url === "/create-users" && method === "POST") {
    const body = [];

    // FIRST CALLBACK — 'data' event: Node.js uses event-driven architecture.
    // Incoming chunks are handled via the event loop and added to the array.
    req.on("data", (chunk) => {
      //re.on is first function and passing the arrow function as n argument to req.on function
      console.log(chunk); // Buffer data chunks
      body.push(chunk); // Pushed into array for later parsing
    });

    // SECOND CALLBACK — 'end' event: All data received, ready to process
    return req.on("end", () => {
      // Buffer.concat used to join all chunks into one buffer
      const parsedBody = Buffer.concat(body).toString(); // Converts buffer to string
      const message = parsedBody.split("=")[1]; // Extracts value from form input
      console.log(message); // Logs raw parsed data
 
      // THIRD CALLBACK — fs.writeFile is asynchronous, and runs in thread pool
      fs.writeFile("task.txt", message, () => {
        // This callback runs after file is written (offloaded to libuv thread pool)
        res.statusCode = 302; // Redirect status
        res.setHeader("Location", "/"); // Response header for redirection
        return res.end(); // Finish response
      });
    });
  }
};

//CORRECT WAY

// module.exports.handler = requestHandler;
// module.exports.someText = 'Some text';

//SHORT CUT KEY 
module.exports=handlerreqst


//THIS IS CALLED SYNTAX ERROR 
// cons; deep = 'deep jadav'

//RUNTIME ERROR IS CODE BEING EXECUTED BUT ON THE BROWSER SIDE YOU FOUND PAGE IS NOT WORKING AND YOU CHECK THE TERMINAL LATER ON CODE IS ERRROR 

//IF CODE DOESNT SHOW THE ERROR BUT IT DOESNT WORK THAT WAY WERE WE DESIRE A OUTPUT SO THATAS CALLED LOGICAL EEORR  
