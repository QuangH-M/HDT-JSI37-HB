// 8 data types: string, number, boolean, null, undefined, object, symbol, bigint

/*
    string: characters enclosed in quotes
    number: mathematical value
    boolean: true or false
    null: absence of any object value
    undefined: a variable that has been declared but not assigned a value
    object: key-value pairs of data
    symbol: a unique and immutable primitive value, often used as object keys
    bigint: a large integer
*/

let name = "John"; // string
let age = 30; // number
let isStudent = false; // boolean
let address = null; // null
let phone; // undefined

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof address);
console.log(typeof phone);


let person1 = { firstName: "Jane", lastName: "Doe" }; // object
let id = Symbol("id"); // symbol
let bigNumber = 9007199254740991n; // bigint

console.log(typeof person);
console.log(typeof id);
console.log(typeof bigNumber);

/*
object: a collection of key-value pairs
array: an ordered collection of values
function: a block of code designed to perform a particular task
*/

let person = { name: "Jane", age: 25, }; // object
let colors = ["red", "blue", "green"]; // array
function showPerson(params) {
    console.log("My name is" + person.name);
} // function

showPerson();

console.log(typeof person);
console.log(typeof colors);
console.log(typeof showPerson);