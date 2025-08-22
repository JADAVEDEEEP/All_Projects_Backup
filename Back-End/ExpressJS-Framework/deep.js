const express = require('express')


const app = express()

app.use((req,res,next)=>{
console.log('First Enter')
res.send(`<html>deep jadav is my name</html>`)
})

app.listen(3000,()=>{
  console.log('deep jadav')
})