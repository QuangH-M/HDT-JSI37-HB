// if, else if, else
/*
 if (condition1) {
     // code to be executed if condition1 is true
} else if (condition2) {
    // code to be executed if condition2 is true
} else {
    // code to be executed if both condition1 and condition2 are false
}

*/

let score = 8.5;

if (score >= 9) {
    console.log("Giỏi");
} else if (score >= 7) {
    console.log("Khá");
} else if (score >= 5) {
    console.log("Trung bình");
} else {
    console.log("Yếu");
}

// ternary operator
/*
condition ? expression1 : expression2
If condition is true, expression1 is executed; otherwise, expression2 is executed.
*/

let age = 18
let canVote = (age >= 18) ? "Can drive" : "Cannot drive";