let name = "Barath";


const callName = () => {
    console.log(name);
}

name = "viknesh"

// most of the time when you run the code in other language 
// you cannot access the variable from the outside of the function
// that is not posible in most of the language, but it is possible in the JS 
// and it is what we call is as Closures

// the entire file is one scope and the function is another One scope 
// and it just not take the name (barath) when the function is defined, 
// it actually taking the current live value of the name (viknesh)

// example 
// if name = Downey 
// if we cal the function 
// after that it will be (Downey)


// Example 2

function outerFunction(outervariable) {
    const outer1= "Hi"
    return function innerFunction(innervariable) {
        console.log(outervariable, "outervariable")
        console.log(innervariable, "innervariable")
        console.log(outer1, "outer1")
    }
}

// Usage example
const newFunction = outerFunction("outer value");
newFunction("inner value");



// Using named export instead of default export with object
export { callName };

