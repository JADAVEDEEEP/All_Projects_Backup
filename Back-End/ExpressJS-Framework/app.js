//we were install express third party pakage and import in app.js file usingh require fucntion 
const express = require('express')
//express() is a function — when you run it, it creates an Express application object.
//app is the Express application object created by calling express(). It represents your web server and provides methods to define routes, use middleware, configure settings, and start listening for incoming requests.
const app = express()

/*app.use is a method in Express.js used to mount middleware functions.

Middleware is a function that has access to the request (req), response (res), and a next function.

app.use can apply middleware to all routes or specific paths.

It allows you to run code before the request reaches the route handler, such as logging, authentication, or data parsing.

*/ 
app.use('/',(req,res,next)=>{//it matches all Routes 
  console.log('first middleware')
  // next()//next funtion will send requst to the another function so it will exrcuted another function 
  next()
})
app.use('/post-product',(req,res,next)=>{
  console.log('second miidleware')
  // next()//next funtion will send requst to the another function so it will exrcuted another function 
  res.send(`<html><h1>First product page</h1></html>`)
})
app.use('/',(req,res,next)=>{
  console.log('third middleware')
  // next()//next funtion will send requst to the another function so it will exrcuted another function 
  res.send(`<html><h1>Second product page</h1></html>`)
})



app.listen(5000)//app.listen that start the server on the port 5000 