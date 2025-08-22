// console.log('Hello from the Node js')
//we stored this important filr system fucntionality fs is modlule amd 
//reqire : reqire is the built method used to import the modules even can write the modules 
//front and backend example 
/*
Node.js = The chef who cooks the food
Browser = The waiter who serves it to the customer (user)

🍲 The chef never directly goes to the table (the browser doesn’t run Node.js) — but the food (data) reaches the user.

*/
// const mod = require('fs')
// const sub = require('./Resuecode')
// const subtraction = require('./reusecode')

// const jadu = require('./Resuecode')
// const last = require('./Resuecode')


// //this method is used to write the write the file to our hard drive
// mod.writeFileSync('second-app.txt',"Hello node js")

// console.log(sub(10,20))
// console.log(subtraction(30,40))
// console.log(jadu('deep',23,'Ahemdabad'))


// function say() {
//   console.log('my name is deep jadav');
// }

// last('Deep Jadav', say);

const mod = require('fs')
const { sub, jadu, last } = require('./Resuecode');  // Destructure the exports

// Use the file system module
mod.writeFile('second-app.txt', "Hello node js");

// Call your functions
console.log(sub(10, 20));
console.log(sub(30, 40)); // This works since sub is reusable
console.log(jadu('deep', 23, 'Ahemdabad'));

// Define the callback
function say() {
  console.log('my name is deep jadav');
}

// Call the last function with a callback
last('Deep Jadav', say);
