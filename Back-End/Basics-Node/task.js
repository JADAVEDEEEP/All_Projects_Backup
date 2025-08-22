
// const fs = require('fs');



// const handlerest =(req,res)=>{
//     const method = req.method; //FOR THE METHOD HTTP
//   const url = req.url; //FOR THE SET THE ROUTES
//     if(url=== '/'){
//           // Event loop executes this non-blocking I/O
//         res.write(`<html><h1>Enter User Name </h1></html>`);
//         res.write(`<html><form action="/create-users" method="POST">
//             <input type="text" name="username">
//             <button type="submit">SEND</button>
//         </form></html>`);
//         return res.end(); // E
//     }
//     if(url==='/create-users' && method==='POST'){
//         const body =[]
//         req.on('data',(chunk)=>{
//             console.log(chunk)
//             body.push(chunk)
//         })
//         return req.on('end',()=>{
//             const parsedBody=Buffer.concat(body).toString()
//             const message = parsedBody.split('=')[1]
//             console.log(message)

//             fs.writeFile('ksds.txt',message,()=>{
//                 res.statusCode = 302; // Redirect status
//                 res.setHeader("Location", "/"); // Response header for redirection
//                 return res.end(); // Finish response
//             })
//         })

//     }
// }
// module.exports=handlerest


const fs = require('fs')

const deeprequst=(req,res)=>{
const url = req.url
const method = req.method

if(url==='/test'){
     res.write(`<html><h1>Enter User Name </h1></html>`);
        res.write(`<html><form action="/create-users" method="POST">
            <input type="text" name="username">
            <button type="submit">SEND</button>
        </form></html>`);
        return res.end(); 
}
if(url==='/create-users' && method==='POST'){
    const body = []
    req.on('data',(chunk)=>{
        body.push(chunk)
    })
   return req.on('end',()=>{
     const parsedBody = Buffer.concat(body).toString(); // Converts buffer to string
                const message = parsedBody.split('=')[1]; // Extracts value from form input
                console.log(message); // Logs raw parsed data
    
                // THIRD CALLBACK — fs.writeFile is asynchronous, and runs in thread pool
                fs.writeFile('task.txt', message, () => {
                    // This callback runs after file is written (offloaded to libuv thread pool)
                    res.setHeader("Location", "/");
                    res.write(`<html><H1>Name : ${message}</H1></html>`)
                    // Response header for redirection
                    return res.end(); // 
                })
   })
}    
}
module.exports=deeprequst