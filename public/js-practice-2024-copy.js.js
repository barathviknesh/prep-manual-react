// Javascript polyfill for forEach method.

// Code
// ======
 Array.prototype.forEach = function(callback) {
 for (var i = 0; i < this.length; i++) {
 if (i in array) {
 callback.call(array[i], i, array);
 }
 }
 };

var array = [1,2,3,4,5];

array.forEach((element,id,arrd)=>{
 console.log(`${element},${id}`,arrd)
});

// #javascript (1 - 5) frequenctly asked output based questions.

//  1. Find the output of below code ?
console.log("Start");
 setTimeout(() => { 
console.log("Timeout"); 
}); 
Promise.resolve().then(() => console.log("Promise")); 
console.log("End");
// ---------------------------------------------------------------------------

2. Find the output ?
var x=10;
 function foo(){ 
var x = 5;
 console.log(x)
 } 
foo(); 
console.log(x)

// Variable Scope
// Global Scope: var x = 10; declares x in the global scope, accessible throughout the entire script.
// Function Scope: var x = 5; inside foo declares a new variable x with function scope, which shadows (does not affect) the global x.

// ---------------------------------------------------------------------------

3. Find the output ?
function x(){ 
for(var i=1;i<=5;i++){
 setTimeout(()=>{
 console.log(i) 
},i*1000) 
} }
x();
// ---------------------------------------------------------------------------

4. Find the output ?
function x(){
let a = 10;
 function d(){
 console.log(a); 
} 
a = 500;
 return d;
}
var z = x();
z();

// ---------------------------------------------------------------------------

5. Find the output ?

getData1() 
getData();
 function getData1(){
 console.log("getData11")
 } 
var getData = () => { 
console.log("Hello") 
}

// What is event capturing ?

// Event capturing is a phase in the event propagation model in JavaScript, where an event is first captured by the outermost element and then propagates inward to the innermost element in the DOM hierarchy. Here’s a more detailed explanation:

<div id="outer">
    <div id="middle">
        <button id="inner">Click me</button>
    </div>
</div>

document.getElementById('outer').addEventListener('click', () => {
    console.log('Outer clicked');
}, true);

document.getElementById('middle').addEventListener('click', () => {
    console.log('Middle clicked');
}, true);

document.getElementById('inner').addEventListener('click', () => {
    console.log('Inner clicked');
}, true);

element.addEventListener('click', function(event) {
    event.stopPropagation(); // Stops further propagation (capturing or bubbling)
    // Your event handling code here
}, true);

element.removeEventListener('click', handler, true); // Remove capturing phase listener


// Must learn concepts before giving hashtag#javascript Interviews

// 𝟏. 𝐅𝐮𝐧𝐝𝐚𝐦𝐞𝐧𝐭𝐚𝐥𝐬
// Basics: Variables, data types, and operators.

// 𝟐. 𝐅𝐮𝐧𝐜𝐭𝐢𝐨𝐧𝐬
// Deep Dive: Scope, closures, 'this' keyword.

// 𝟑. 𝐄𝐒𝟔 𝐅𝐞𝐚𝐭𝐮𝐫𝐞𝐬
// Modern Syntax: Arrow functions, destructuring, spread/rest operators & template literals.

// 𝟒. 𝐀𝐬𝐲𝐧𝐜 𝐉𝐚𝐯𝐚𝐒𝐜𝐫𝐢𝐩𝐭
// Handling Asynchronous Operations: Promises and async/await.

// 𝟓. 𝐃𝐎𝐌 𝐌𝐚𝐧𝐢𝐩𝐮𝐥𝐚𝐭𝐢𝐨𝐧
// Interacting DOM & Effective methods for manipulating the dom.

// 𝟔. 𝐄𝐯𝐞𝐧𝐭 𝐇𝐚𝐧𝐝𝐥𝐢𝐧𝐠
// Events: Event listeners, event delegation, and the event object.

// 𝟕. 𝐏𝐫𝐨𝐭𝐨𝐭𝐲𝐩𝐞𝐬 𝐚𝐧𝐝 𝐂𝐥𝐚𝐬𝐬𝐞𝐬
// Inheritance: JavaScript's prototypal inheritance and ES6 classes.

// 𝟖. 𝐂𝐥𝐨𝐬𝐮𝐫𝐞𝐬
// This concept is often tested in interviews.

// 𝟗. 𝐌𝐨𝐝𝐮𝐥𝐞 𝐒𝐲𝐬𝐭𝐞𝐦𝐬
// Modular Code: CommonJS, AMD, and ES6 modules.

// 𝟏𝟎. 𝐀𝐉𝐀𝐗 𝐚𝐧𝐝 𝐅𝐞𝐭𝐜𝐡 𝐀𝐏𝐈
// Making asynchronous HTTP requests.

// 𝟏𝟏. 𝐃𝐞𝐬𝐢𝐠𝐧 𝐏𝐚𝐭𝐭𝐞𝐫𝐧𝐬
// Common Patterns: Singleton, Observer, and Module.

// 𝟏𝟐. 𝐉𝐒𝐎𝐍
// Data Format: Parsing and stringifying JSON.

// 𝟏𝟑. 𝐄𝐫𝐫𝐨𝐫 𝐇𝐚𝐧𝐝𝐥𝐢𝐧𝐠
// Graceful Handling: Using try...catch.

// 𝟏𝟒. 𝐃𝐚𝐭𝐚 𝐒𝐭𝐫𝐮𝐜𝐭𝐮𝐫𝐞𝐬
// Arrays, objects, maps, and sets,reduce.etc

// 𝟏𝟔. 𝐁𝐮𝐢𝐥𝐝 𝐓𝐨𝐨𝐥𝐬
// Bundling and Transpiling: Webpack and Babel.

// 𝟏𝟕. 𝐓𝐞𝐬𝐭𝐢𝐧𝐠
// Frameworks: Jest and Mocha.

// 𝟏𝟖. 𝐃𝐞𝐛𝐮𝐠𝐠𝐢𝐧𝐠: Proficiency with browser developer tools.

// 𝟏𝟗. 𝐄𝐒𝐋𝐢𝐧𝐭 𝐚𝐧𝐝 𝐂𝐨𝐝𝐞 𝐒𝐭𝐲𝐥𝐞: Adhering to code style guidelines.

// 𝟐𝟎. 𝐒𝐞𝐜𝐮𝐫𝐢𝐭𝐲
// Understanding common vulnerabilities like XSS and CSRF.

// 𝟐𝟏. 𝐏𝐫𝐨𝐦𝐢𝐬𝐞𝐬 & 𝐀𝐬𝐲𝐧𝐜/𝐀𝐰𝐚𝐢𝐭
// Advanced usage of promises and async/await.

// 𝟐𝟐. 𝐌𝐨𝐝𝐞𝐫𝐧 𝐉𝐚𝐯𝐚𝐒𝐜𝐫𝐢𝐩𝐭 𝐅𝐫𝐚𝐦𝐞𝐰𝐨𝐫𝐤𝐬
// Frameworks: React, Angular, Vue.js.

// 𝟐𝟑. 𝐖𝐨𝐫𝐤𝐢𝐧𝐠 𝐰𝐢𝐭𝐡 𝐀𝐏𝐈𝐬
// API Integration: How to integrate external APIs.

// 𝟐𝟒. 𝐃𝐨𝐜𝐮𝐦𝐞𝐧𝐭𝐚𝐭𝐢𝐨𝐧
// Clarity: Keeping your code well-documented.

// 𝟐𝟓. 𝐀𝐮𝐭𝐨𝐦𝐚𝐭𝐢𝐨𝐧
// Task Runners: Grunt and Gulp.

// 𝟐𝟔. 𝐏𝐫𝐨𝐠𝐫𝐞𝐬𝐬𝐢𝐯𝐞 𝐖𝐞𝐛 𝐀𝐩𝐩𝐬 (𝐏𝐖𝐀𝐬): 
// Service workers and related technologies.

// 𝟐𝟕. 𝐖𝐞𝐛 𝐏𝐞𝐫𝐟𝐨𝐫𝐦𝐚𝐧𝐜𝐞
// Techniques for optimizing code for speed & efficiency.

// 𝟐𝟖. 𝐑𝐞𝐬𝐩𝐨𝐧𝐬𝐢𝐯𝐞 𝐃𝐞𝐬𝐢𝐠𝐧
// Mobile First: Techniques for building responsive and adaptive UI

// 𝟐𝟗. 𝐕𝐞𝐫𝐬𝐢𝐨𝐧 𝐂𝐨𝐧𝐭𝐫𝐨𝐥 : Git

// 𝟑𝟎. 𝐀𝐜𝐜𝐞𝐬𝐬𝐢𝐛𝐢𝐥𝐢𝐭𝐲
// A11y: Ensuring web applications are accessible to all users, including those with disabilities.

// 𝟑𝟏. 𝐂𝐫𝐨𝐬𝐬-𝐁𝐫𝐨𝐰𝐬𝐞𝐫 𝐂𝐨𝐦𝐩𝐚𝐭𝐢𝐛𝐢𝐥𝐢𝐭𝐲
// Consistency: Techniques for ensuring your application works across different browsers.


function findLongestWord(sentence) {
  // Remove punctuation using regex and split the sentence into an array of words
  const words = sentence.replace(/[^\w\s]/gi, '').split(' ');

  let longestWord = '';

  for (let word of words) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }

  return longestWord;
}

// Example usage
const sentence = "The quick, brown fox jumps over the lazy dog!";
const longestWord = findLongestWord(sentence);
console.log(`The longest word is: ${longestWord}`); // Output: "jumps"


function isPalindrome(str) {
    // Step 1: Normalize the string by converting to lowercase and removing non-alphanumeric characters
    const normalizedStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  
    // Step 2: Reverse the normalized string
    const reversedStr = normalizedStr.split('').reverse().join('');
  
    // Step 3: Compare the original normalized string with the reversed string
    return normalizedStr === reversedStr;
  }
  
  // Example usage
  const string1 = "A man, a plan, a canal: Panama";
  const string2 = "Hello, World!";
  
  console.log(isPalindrome(string1)); // Output: true
  console.log(isPalindrome(string2)); // Output: false


Removing duplicates from an array

function removeDuplicates(arr) {
  return [...new Set(arr)];
}

// Example usage
const array = [1, 2, 2, 3, 4, 4, 5];
const uniqueArray = removeDuplicates(array);
console.log(uniqueArray); // Output: [1, 2, 3, 4, 5]



const removeDuplicates = array => array.filter((value, index, self) => self.indexOf(value) === index);

// Example usage
const array = [1, 2, 3, 2, 4, 1, 5];

const uniqueArray = removeDuplicates(array);

console.log("Original Array:", array); // Output: [1, 2, 3, 2, 4, 1, 5]
console.log("Array with Duplicates Removed:", uniqueArray); // Output: [1, 2, 3, 4, 5]



Array.prototype.fff = function(callback) {
var F = []
    for(var i = 0; i < this.length; i++){
        if(i in this){
            if(callback.call(this[i], this[i], i, this)){

                F.push(this[i]);
            }
        }
    }
    return F
}


var filteredResult = array.fff((element, id, arr) => {
  return element % 2 !== 0;
});



Array.prototype.maps = function(callback) {
  var mappedArray = [];
  for (var i = 0; i < this.length; i++) {
    if (i in this) {
      mappedArray.push(callback.call(this[i], this[i], i, this));
    }
  }
  return mappedArray;
};

var array = [1, 2, 3, 4, 5];

var mappedResult = array.maps((element, id, arr) => {
  return element * 2;
});



p = new Promise((resolve, reject)=>{


  let a = 1+1 
  
      if(a !==2 ){
          resolve('success')
      }else{
          reject('FFF')
      }
      
  })


  p.then((d)=> console.log(d,"d")).catch((e)=> console.log(e,"e"))

  const a = () => new Promise((resolve, reject)=>{


    let a = 1+1 
    
        if(a !==2 ){
            resolve('success')
        }else{
            reject('FFF')
        }
        
    })

    const b = () => new Promise((resolve, reject)=>{


      let a = 1+1 
      
          if(a !==2 ){
              resolve('success')
          }else{
              reject('FFF')
          }
          
      })

      const c = () => new Promise((resolve, reject)=>{


        let a = 1+1 
        
            if(a !==2 ){
                resolve('success')
            }else{
                reject('FFF')
            }
            
        })



 async function Parallel () {
    const promises = [a(), b(), c()];

    const [out1,out2,out3] =  await Promise.all(promises)

    const [out4,out5,out6] =  await Promise.allSettled(promises)

    console.log(out1,out2,out3, out4,out5,out6)

  }

  function race () {
    const promises = [a(), b(), c()];

    const [out1,out2,out3] =  await Promise.race(promises)

    
  }

  async function sequence () {
 

    await a()
    await b()
    await c()


    
  }



  


  
  
