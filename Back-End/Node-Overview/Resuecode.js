// Define your functions
function sub(a, b) {
  return a + b;
}

function jadu(name, age, city) {
  return name + age + city;
}

function last(name, callback) {
  console.log(name);
  callback();  // This must be a function when called
}

// Export all functions together
module.exports = {
  sub,
  jadu,
  last
};
