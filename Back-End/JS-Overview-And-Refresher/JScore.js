//Refrence type multipe object can use same refrence type 



const school = {
   name:'deep'
}
const newPeroson = school
newPeroson.name = 'Rahul'
console.log(school.name)
console.log(newPeroson.name)

//primtives can holds their Actual copy of vlue for both saprate variabies 

// let a=20
// let b=a

// b=10

// console.log(`Value of A : ${a} Value of B : ${b}`)

/*
Concept	Real-life Example	Programming Equivalent
Primitive	Each person has their own book copy	let a = 5; let b = a;
Reference	Two people using the same library book	let obj1 = {...}; let obj2 = obj1;

*/ 

let myBook = "Harry Potter";
let friendBook = myBook;  // friend gets a copy
friendBook = "Lord of the Rings";

console.log(myBook)
console.log(friendBook)

//JS code With Arrow ES6 Feature function With let and const 

const name ='deep jadav'
const age = 25
const city ='Ahemdabad'

// age = 30 

let result = (Name,age,city)=>`
Name : ${Name}
Age : ${age}
City : ${city}`
console.log(result(name,age,city))



//this : this basicaly used to define current object propties 
//object Constructor

const constructor = (name,age)=>name+age

let deep =  constructor('deep',25)

let deep2 =  constructor('deep',25)
let deep3 =  constructor('deep',25)
console.log(deep+deep2+deep3)

/// ways define the object propties 

const define = {
  rahu:'ketu',
  bahu:'bali',
  desi:'chora'
  
}
let {rahu,bahu,desi}=define

console.log(`First one: ${rahu} Second one : ${bahu} Third one : ${desi}`)

//Searching using arrow function 

const users = [
  { id: 1, name: 'Deep Jadav', city: 'Ahmedabad' },
  { id: 2, name: 'Ravi Sharma', city: 'Mumbai' },
  { id: 3, name: 'Sneha Patel', city: 'Delhi' },
  { id: 4, name: 'Amit Singh', city: 'Ahmedabad' },
];
function searching(name,city) {
  return users.filter(user =>
    user.name.toLowerCase().includes(name.toLowerCase()) &&
    user.city.toLowerCase().includes(city.toLowerCase())
  );
}
console.table(searching('','Mumbai'))

//ARRAYS METHODS 
const array = [10,20,30,40]
console.log(array.map(num=>num*20))
console.log(array)

//REFRENCE TYPE ARRAY AND OBJECT 

const array_tow = [10,20,30,40]
array_tow.push(50)
console.log(array_tow)
console.log(array_tow)

let obc1={
  name:'jadu'
}
let obc2=obc1
obc2.name='deep'
console.log(obc2)
console.log(obc1)


// //SESRCHING WITH API ASYNC AWAIT 
// async function searchProducts(title, price) {
//   const response = await fetch("https://fakestoreapi.com/products");
//   const products = await response.json();

//   // Filter the products based on title and price
//   const filtered = products.filter(product =>
//     product.title.toLowerCase().includes(title.toLowerCase()) &&
//     (price === '' || product.price === Number(price))
//   );

//   return filtered;
// }

// // Pagination function defined outside
// function paginate(products, page = 1, pageSize = 5) {
//   const start = (page - 1) * pageSize;
//   return products.slice(start, start + pageSize);
// }

// // Example usage
// searchProducts('', 55.99).then(results => {
//   const paginatedResults = paginate(results, 1, 5);
//   console.table(paginatedResults);
// });


// //SPREAD AND REST OPERATIRS 

const restPerameter = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

// const rest =(...args)=>console.log(...args)

// console.log(rest(...restPerameter))

// restPerameter.splice(1,2,'deep')
// console.log(restPerameter)

// const deeps = restPerameter.slice(0,4)
// console.log(deeps)

// //DESTRCTRING : i already know 

// //ASYNC
// console.log("1");

// setTimeout(() => {
//   console.log("2");
// }, 1000); // runs after 1 second

// console.log("3");

// // Output: 1 → 3 → (after 1 second) 2

for(i=0;i<=restPerameter.length;i++){
  console.log(restPerameter[i])
}
const person = {
  name: "Alice",
  age: 25,
  city: "New York"
};
//for in
for(let x in person){
  console.log(x)
}

//ASYNC AWAIT PROMIE 
// A function that returns a Promise
function fetchUserData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("✅ User data fetched!");
    }, 2000); // Simulates a 2-second delay
  });
}

// Async function using await
async function getUser() {
  console.log("🔄 Fetching user data...");
  
  const result = await fetchUserData();  // waits for Promise to resolve

  console.log(result); // logs after 2 seconds
  console.log("🚀 Done!");
}

getUser();

