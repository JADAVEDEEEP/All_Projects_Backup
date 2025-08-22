// Import the express package
const express = require('express')

// Create an Express application object
const app = express()

// 🔹 First middleware: runs for all requests ('/')
// Logs a message, then calls next() to continue
app.use('/', (req, res, next) => {
  console.log('First Middleware')
  next() // pass the request to the next middleware/route
})

// 🔹 Second middleware: only runs for requests to '/users'
// Logs a message and sends a response (ends request here)
app.use('/users', (req, res, next) => {
  console.log('Second Middleware')
  res.send(`<html>Users data </html>`) // response for '/users'
})

// 🔹 Third middleware: runs for '/' route
// If '/users' didn't match, this one will handle '/' and send response
app.use('/', (req, res, next) => {
  console.log('Third Middleware')
  res.send(`<html>this is the second deep</html>`) // response for '/'
})

// Start the server on port 5000
// Now the app listens for incoming requests at http://localhost:5000
app.listen(5000)
