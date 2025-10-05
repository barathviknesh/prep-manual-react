// in javascript all of your code runs from Top of the file to the bottom in the order



// In JavaScript, hoisting is a behavior where variable and function declarations
// are moved to the top of their containing scope during the compilation phase.

// 1. Function Declaration Hoisting
// Function declarations are completely hoisted - both declaration and definition
console.log(add(2, 3)); // Works! Outputs: 5
function add(a, b) {
    return a + b;
}

// 2. var Hoisting
// Only the declaration is hoisted, not the initialization
console.log(varVariable); // Outputs: undefined (not an error)
var varVariable = "I'm a var";
console.log(varVariable); // Outputs: "I'm a var"

// 3. let and const are NOT hoisted in the same way
// They are hoisted but not initialized, creating a "temporal dead zone"
// console.log(letVariable); // Error: Cannot access 'letVariable' before initialization
let letVariable = "I'm a let";

// 4. Function Expression Hoisting
// Function expressions using var are hoisted as undefined
// console.log(multiply(2, 3)); // Error: multiply is not a function
var multiply = function (a, b) {
    return a * b;
};
console.log(multiply(2, 3)); // Works now! Outputs: 6

// 5. Arrow Function Hoisting
// Arrow functions behave like function expressions
// console.log(divide(6, 2)); // Error: divide is not a function
var divide = (a, b) => a / b;
console.log(divide(6, 2)); // Works now! Outputs: 3

// 6. Class Declaration Hoisting
// Classes are hoisted but remain uninitialized
// const p = new Person(); // Error: Cannot access 'Person' before initialization
class Person {
    constructor(name) {
        this.name = name;
    }
}
const p = new Person("John"); // Works now!

// 7. Real-world hoisting example - potential bug
function getItemPrice(item) {
    if (item.onSale) {
        // This price variable is hoisted to function scope!
        var price = item.salePrice;
    } else {
        // This tries to redefine the same hoisted variable
        var price = item.regularPrice;
    }

    // Because of hoisting, price exists even if item.onSale is false
    console.log("Final price:", price);
    return price;
}

// The above is effectively interpreted as:
function getItemPriceExplained(item) {
    var price; // Hoisted declaration

    if (item.onSale) {
        price = item.salePrice; // Assignment
    } else {
        price = item.regularPrice; // Assignment
    }

    console.log("Final price:", price);
    return price;
}

// 8. Block scope and hoisting with let
function blockScopeExample() {
    // Using let creates proper block scope without hoisting issues
    if (true) {
        let blockScoped = "I'm properly scoped";
        console.log(blockScoped);
    }
    // console.log(blockScoped); // Error: blockScoped is not defined
}

// 9. Nested function hoisting
function outer() {
    // inner is hoisted within outer
    inner(); // Works!

    function inner() {
        console.log("I'm hoisted inside outer");
    }
}