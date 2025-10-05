// JavaScript Functions Types - Interview Preparation Guide

// The guide includes 15 different function types:

// 1.Function Declaration - The standard way to define functions
// 2.Function Expression - Functions assigned to variables
// 3.Arrow Functions - The ES6 concise syntax with lexical this
// 4.Method Functions - Functions as object properties
// 5.Shorthand Methods - ES6 concise object method syntax
// 6.Constructor Functions - For creating object instances
// 7.Class Methods - Modern ES6 class-based approach
// 8.Generator Functions - Functions that can pause and resume
// 9.Async Functions - For working with promises and async code
// 10.IIFE - Immediately Invoked Function Expressions
// 11.Higher Order Functions - Functions that work with other functions
// 12.Callback Functions - Functions passed as arguments
// 13.Pure Functions - Functions without side effects
// 14.Recursive Functions - Functions that call themselves
// 15.Curried Functions - Functions that take multiple arguments one at a time

// ----------------------------------------
// 1. Function Declaration (Regular Function)
// ----------------------------------------
// - Hoisted (can be called before declaration)
// - Has 'this' binding based on how it's called
// - Has arguments object
function greet(name) {
    return `Hello, ${name}!`;
}
console.log(greet("John")); // Output: Hello, John!


// ----------------------------------------
// 2. Function Expression
// ----------------------------------------
// - Not hoisted (must be defined before use)
// - Anonymous function assigned to a variable
// - Has 'this' binding based on how it's called
// - Has arguments object
const sayHello = function(name) {
    return `Hello, ${name}!`;
};
console.log(sayHello("Jane")); // Output: Hello, Jane!


// ----------------------------------------
// 3. Arrow Function
// ----------------------------------------
// - More concise syntax
// - Not hoisted
// - No 'this' binding (inherits from parent scope)
// - No arguments object
// - Cannot be used as constructors
const greetArrow = (name) => {
    return `Hello, ${name}!`;
};
console.log(greetArrow("Alice")); // Output: Hello, Alice!

// Shorter syntax for single return statement
const multiply = (a, b) => a * b;
console.log(multiply(5, 3)); // Output: 15


// ----------------------------------------
// 4. Method (Function as Object Property)
// ----------------------------------------
// - Function defined as property of an object
// - 'this' refers to the object
const person = {
    name: "Bob",
    greet: function() {
        return `Hello, I'm ${this.name}!`;
    }
};
console.log(person.greet()); // Output: Hello, I'm Bob!


// ----------------------------------------
// 5. Shorthand Method Definition (ES6)
// ----------------------------------------
// - Shorter syntax for methods in objects
const calculator = {
    add(a, b) {
        return a + b;
    },
    subtract(a, b) {
        return a - b;
    }
};
console.log(calculator.add(5, 3)); // Output: 8


// ----------------------------------------
// 6. Constructor Function
// ----------------------------------------
// - Used with 'new' keyword to create objects
// - 'this' refers to the new instance
function Person(name, age) {
    this.name = name;
    this.age = age;
    this.sayHello = function() {
        return `Hello, I'm ${this.name}!`;
    };
}
const bob = new Person("Bob", 30);
console.log(bob.sayHello()); // Output: Hello, I'm Bob!


// ----------------------------------------
// 7. Class Method (ES6)
// ----------------------------------------
// - Method defined within a class
// - Modern way to create objects
class Student {
    constructor(name, grade) {
        this.name = name;
        this.grade = grade;
    }
    
    getDetails() {
        return `${this.name} is in grade ${this.grade}`;
    }
}
const emma = new Student("Emma", 10);
console.log(emma.getDetails()); // Output: Emma is in grade 10


// ----------------------------------------
// 8. Generator Function
// ----------------------------------------
// - Returns a Generator object
// - Can pause and resume execution with yield
function* countToThree() {
    yield 1;
    yield 2;
    yield 3;
}
const counter = countToThree();
console.log(counter.next().value); // Output: 1
console.log(counter.next().value); // Output: 2
console.log(counter.next().value); // Output: 3


// ----------------------------------------
// 9. Async Function
// ----------------------------------------
// - Always returns a Promise
// - Can use await keyword inside
async function fetchData() {
    try {
        // Simulating API call
        const data = await Promise.resolve({ name: "John", id: 123 });
        return `User: ${data.name}`;
    } catch (error) {
        return "Error fetching data";
    }
}
// Usage:
// fetchData().then(result => console.log(result));


// ----------------------------------------
// 10. IIFE (Immediately Invoked Function Expression)
// ----------------------------------------
// - Runs as soon as defined
// - Creates private scope for variables
(function() {
    const privateName = "Secret";
    console.log(`This is ${privateName} and runs immediately`);
})();
// privateName is not accessible here


// ----------------------------------------
// 11. Higher Order Functions
// ----------------------------------------
// - Functions that take or return other functions
function createMultiplier(factor) {
    // Returns a new function
    return function(number) {
        return number * factor;
    };
}
const double = createMultiplier(2);
console.log(double(5)); // Output: 10


// ----------------------------------------
// 12. Callback Functions
// ----------------------------------------
// - Functions passed as arguments to other functions
function processData(data, callback) {
    // Process data
    const result = `Processed: ${data}`;
    // Call the callback function with the result
    callback(result);
}
processData("Sample Data", function(result) {
    console.log(result); // Output: Processed: Sample Data
});


// ----------------------------------------
// 13. Pure Function
// ----------------------------------------
// - Always returns same output for same input
// - No side effects
function addNumbers(a, b) {
    return a + b;
}
console.log(addNumbers(5, 3)); // Always returns 8 for inputs 5 and 3


// ----------------------------------------
// 14. Recursive Function
// ----------------------------------------
// - A function that calls itself
function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}
console.log(factorial(5)); // Output: 120 (5 * 4 * 3 * 2 * 1)


// ----------------------------------------
// 15. Curried Function
// ----------------------------------------
// - Function that takes multiple arguments one at a time
function curry(fn) {
    return function(a) {
        return function(b) {
            return fn(a, b);
        };
    };
}
const curriedAdd = curry((a, b) => a + b);
console.log(curriedAdd(2)(3)); // Output: 5
