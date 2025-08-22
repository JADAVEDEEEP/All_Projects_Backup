const fs = require('fs')

const reqsthandler =(req,res)=>{
  const method = req.method; //FOR THE METHOD HTTP
  const url = req.url; //FOR THE SET THE ROUTES

  //this is static Route when you hit this route in the localhost it will retrun the responce as FORM
  if (url === "/test") {
    //it used to write the responce of the body in to browser like html,json
    res.write(`
        <html>
        <body>
        <form action="/message" method="POST">
        <input type="text" name="message">
        <button type=submit>SEND</button>
        </form>
        </body>
        </html>`);
    return res.end();
  }
  if (url === "/message" && method === "POST") {
    const body=[]
    req.on('data',(chunk)=>{//CALLBAKCS
      console.log(chunk)
       body.push(chunk)
    })//slowes us to listen to sevral events 
   return req.on('end',()=>{//CALLBACKS
      const parsebody = Buffer.concat(body).toString()//it will hold the chunk for the temrotrpry and convert arrray into string 
      const message = parsebody.split('=')[1]
      fs.writeFile("message.txt", message,()=>{//HNDE
      console.log(parsebody)
      res.statusCode = 302; //it may used to redirect to the given set header location
      res.setHeader("Location", "/test");//it used to set the fromat of the setheader 
      return res.end();
      });//that creates the file and stored the dynamice name as user inputs 
     
    })
  }
}
module.exports=reqsthandler