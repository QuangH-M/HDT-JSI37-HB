// math operators
/*
+	Addition
	Example: 2 + 3 // 5
-	Subtraction
	Example: 5 - 2 // 3
*	Multiplication
	Example: 4 * 3 // 12
**	Exponentiation
	Example: 2 ** 3 // 8
/	Division
	Example: 8 / 2 // 4
%	Modulus (Division Remainder)
	Example: 7 % 3 // 1
++	Increment
	Example: let a = 1; a++; // a becomes 2
--	Decrement
	Example: let b = 2; b--; // b becomes 1
*/

let a = 10;
let b = 3;
console.log("Division Remainder:" + (a % b));

// assignment operators
/*
=	Assignment
    Example: let x = 5;
+=	Addition Assignment
    Example: x += 3; // x = x + 3
-=	Subtraction Assignment
    Example: x -= 2; // x = x - 2
*=	Multiplication Assignment
    Example: x *= 4; // x = x * 4
/=	Division Assignment
    Example: x /= 2;  // x = x / 2      
%=	Modulus Assignment
    Example: x %= 3; // x = x % 3    
*/

let x = 5;
x -= 2; // x = x - 2
console.log("Subtraction Assignment:" + x); 
x += 3; // x = x + 3
console.log("Addition Assignment:" + x);
x *= 2; // x = x * 2
console.log("Multiplication Assignment:" + x);
x %= 4; // x = x % 4
console.log("Modulus Assignment:" + x);
// code run in order from top to bottom, operators are executed based on precedence

// comparison operators
/*
==	Equal to
===	Strict equal to (value and type)
!=	Not equal to
!==	Strict not equal to (value and type)
>	Greater than
<	Less than
>=	Greater than or equal to
<=	Less than or equal to
*/

console.log("Equal to:" + (5 == "5")); // true
console.log("Strict equal to:" + (5 === "5")); // false
console.log("Not equal to:" + (5 != 3)); // true
console.log("Strict not equal to:" + (5 !== "5")); // true
console.log("Greater than:" + (7 > 3)); // true
console.log("Less than:" + (2 < 5)); // true
console.log("Greater than or equal to:" + (5 >= 5)); // true
console.log("Less than or equal to:" + (4 <= 6)); // true

// logical operators
/*
&&	Logical AND
    Example: (condition1 && condition2) is true if both condition1 and condition2 are true
||	Logical OR
    Example: (condition1 || condition2) is true if one of them is true
!	Logical NOT
    Example: !condition is true if said condition is false
*/

let student = true;
let age = 20;

if (student == true && age == 18) {
    console.log("True");
} else {
    console.log("False");
} // False

if (student == true || age == 18) {
    console.log("True");
} else {
    console.log("False");
} // False

if (!student == true || age == 18) {
    console.log("True");
} else {
    console.log("False");
} // False