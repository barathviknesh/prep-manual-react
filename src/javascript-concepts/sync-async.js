// SYNCHRONOUS VS ASYNCHRONOUS JAVASCRIPT
// Interview Questions and Answers

// 1. What is the difference between synchronous and asynchronous code execution?

/*
Answer:
Synchronous code executes line by line, blocking further execution until the current line completes.
Asynchronous code allows operations to run in the background, continuing execution without waiting.

Key differences:
- Synchronous: Sequential, blocking execution
- Asynchronous: Parallel, non-blocking execution
*/

// Example of synchronous code
console.log("First");
console.log("Second");
console.log("Third");
// Output is always: First, Second, Third

// Example of asynchronous code
console.log("First");
setTimeout(() => {
  console.log("Second - after 2 seconds");
}, 2000);
console.log("Third");
// Output: First, Third, Second - after 2 seconds


// 2. Explain the event loop in JavaScript.

/*
Answer:
The event loop is JavaScript's 
mechanism for executing code, 
handling events, 
and processing asynchronous operations.

How it works:
1. Call Stack: Executes synchronous code
2. Web APIs (in browsers)/C++ APIs (in Node.js): Handle asynchronous operations
3. Callback Queue: Holds callbacks ready for execution 
4. Microtask Queue: Higher priority queue for Promises and queueMicrotask
5. Event Loop: Checks if call stack is empty, then moves callbacks to call stack
*/

// Example of the event loop
console.log("Start"); // 1. Goes to call stack, executes immediately

setTimeout(() => {
  console.log("Timeout callback"); // 4. Executes after stack is clear
}, 0);

Promise.resolve().then(() => {
  console.log("Promise callback"); // 3. Executes after stack clear (microtask priority)
});

console.log("End"); // 2. Goes to call stack, executes immediately

// Output: Start, End, Promise callback, Timeout callback


// 3. What is "blocking code" and why should it be avoided?

/*
Answer:
Blocking code prevents JavaScript from executing other code until it completes.
It should be avoided because JavaScript runs in a single thread, so blocking code
freezes the entire application, leading to poor user experience.
*/

// Example of blocking code
function blockingOperation() {
  console.log("Starting expensive operation...");
  
  // Simulating a CPU-intensive operation
  const startTime = Date.now();
  while (Date.now() - startTime < 3000) {
    // This tight loop blocks JavaScript for 3 seconds
    // Nothing else can run during this time
  }
  
  console.log("Finished expensive operation");
}

console.log("Before blocking operation");
blockingOperation(); // This blocks everything until it completes
console.log("After blocking operation"); // This won't run until blockingOperation completes

// Better non-blocking alternative
console.log("Before non-blocking operation");
setTimeout(() => {
  console.log("Operation in asynchronous callback");
}, 0);
console.log("After non-blocking operation"); // This runs immediately


// 4. How does JavaScript handle concurrency given it's single-threaded?

/*
Answer:
JavaScript achieves concurrency through:
1. Event Loop: Manages asynchronous operations without blocking
2. Callback-based APIs: Defers execution of code until operations complete
3. Promises: Provides better control over asynchronous operations
4. Async/await: Makes asynchronous code look synchronous while maintaining non-blocking behavior

JavaScript delegates time-consuming operations to the browser/Node.js environment,
which can use multiple threads, and then handles results when they're ready.
*/

// Example of JavaScript concurrency
console.log("Starting concurrent operations");

// Network request (handled by browser/Node.js in background)
fetch('https://jsonplaceholder.typicode.com/todos/1')
  .then(response => response.json())
  .then(data => console.log("Fetch completed:", data))
  .catch(error => console.error("Fetch error:", error));

// Timer (handled by browser/Node.js in background)
setTimeout(() => {
  console.log("Timer completed");
}, 2000);

// File read in Node.js (handled in background)
// fs.readFile('file.txt', 'utf8', (err, data) => {
//   if (err) console.error("Read error:", err);
//   else console.log("Read completed:", data);
// });

// Main thread continues execution immediately
console.log("Concurrent operations started, main thread not blocked");

// All these operations happen concurrently despite JavaScript being single-threaded
