//  scope is always allowed to look outwards it just cannot look inwards


// Block 

// - Variables declared with let and const inside a pair of curly braces {} have block scope
//  and are only accessible within that block
{
    const blockScoped = "I'm only available inside this block";
    let alsoBlockScoped = "Me too!";
}

// Block scope with if condition
function weatherCheck(temperature) {
    // Function scope variable - accessible throughout the function
    let message = "Weather status: ";
    
    if (temperature > 30) {
        // Block scoped variable - only accessible inside this if block
        const feeling = "hot";
        let recommendation = "Stay hydrated";
        var alert = "Heat warning"; // Note: var is NOT block scoped!
        
        console.log(message + "It's " + feeling); // Works: message is from outer scope
        console.log(recommendation); // Works: recommendation is in current block
    }
    
    console.log(message); // Works: message is function scoped
    // console.log(feeling); // Error: feeling is block scoped to the if statement
    // console.log(recommendation); // Error: recommendation is block scoped to the if statement
    console.log(alert); // Works: var ignores block scope and is hoisted to function level!
    
    return message;
}

// Local

// - Variables declared inside a function are only accessible within that function 
// and any nested functions (closures)
function exampleFunction() {
    const localVar = "I'm only available inside this function";
}

// Script <script defer></script> 

//  - Variables declared outside any function 
// or block in a regular script have script scope 
// and are accessible throughout the entire script
var scriptScoped = "I'm available anywhere in this script file";


// Module <script type="module"></script> 

// - Variables declared at the top level of a module are scoped to that module 
// and not globally accessible unless explicitly exported
// In module: const moduleVar = "I'm only available in this module unless exported";


// Global 

// Variables declared without let/const/var 
// or with var at the top level are globally scoped 
// and accessible from anywhere in the code
globalVar = "I'm available everywhere"; // Not recommended!
var alsoGlobal = "I'm also available everywhere when at top level";


// Lexical Scope

// Lexical scope (also known as static scope) means that the scope of a variable
// is determined by its position in the written code (where it is defined),
// not where or when the function is called.
// Inner functions have access to variables in their outer/parent scopes.

function outer() {
    const outerVariable = "I am from the outer function";
    
    function inner() {
        // inner() can access outerVariable because of lexical scoping
        console.log(outerVariable); // Outputs: "I am from the outer function"
    }
    
    inner();
}

// outer();
