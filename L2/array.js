// Array
// 1. Array Creation
let myArray = ["A", 1, 4, 3.67, [1,2,3] , true, { name: "A", age: 20 }]; // mixed data types
console.log("Original Array:", myArray);

// index - []: position of element in array, starting from 0
// item - (): element in array

let nums = new Array(1,2,3,4,5)
console.log("Nums Array:", nums);

// 2. Accessing Array Elements - using index []

console.log("Name and info:", myArray[6])

// change an array element

myArray[1] = 100;
console.log("Modded Array:", myArray);

// 3. Array Length

console.log("Array Length:", myArray.length);

// 4. Looping through an Array

for (let i = 0; i < myArray.length; i++) {
    const element = myArray[i];
    console.log("Element at index", i, "is", element);
}

// 5. Array Methods
/*
| Hàm           | Mô tả                     | Ví dụ                     |
| ------------- | ------------------------- | ------------------------- |
| `push()`      | Thêm vào cuối             | `fruits.push("Nho")`      |
| `pop()`       | Xoá phần tử cuối          | `fruits.pop()`            |
| `shift()`     | Xoá phần tử đầu           | `fruits.shift()`          |
| `unshift()`   | Thêm vào đầu              | `fruits.unshift("Dưa")`   |
| `slice(a, b)` | Cắt mảng từ `a` đến `b-1` | `fruits.slice(1, 3)`      |
| `splice()`    | Xoá hoặc thêm phần tử     | `fruits.splice(1, 1)`     |
| `indexOf()`   | Vị trí phần tử            | `fruits.indexOf("Chuối")` |
| `includes()`  | Kiểm tra có tồn tại       | `fruits.includes("Táo")`  |
*/

let fruits = ["Táo", "Chuối", "Cam"];
console.log("Original Fruits (Táo, Chuối, Cam):", fruits);

// push 
fruits.push("Nho");
console.log("After Push (Nho):", fruits);

// pop
fruits.pop();
console.log("After Pop (Nho):", fruits);

// shift
fruits.shift();
console.log("After Shift (Táo):", fruits);

// unshift
fruits.unshift("Dưa");
console.log("After Unshift (Dưa):", fruits);

// slice
let citrus = fruits.slice(1, 3);
console.log("Sliced Fruits (1 to 3):", citrus);

// splice
fruits.splice(1, 1);
console.log("After Splice (remove index 1):", fruits);

// indexOf (not found returns -1)
let index = fruits.indexOf("Chuối");
console.log("Index of Chuối:", index);

// includes (returns true/false)
let hasTao = fruits.includes("Táo");
console.log("Includes Táo:", hasTao);