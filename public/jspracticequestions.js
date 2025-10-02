// 1. Write a Program to reverse a string in JavaScript

// let reverseSTR = ((st) => { console.log(st.split("").reverse().join("")) });

// 2. Write a Program to check whether a string is a palindrome string.

// let isPalimdrome = ((str) => { return str === str.split("").reverse().join("") });

// 3. Find the largest number in an array in JavaScript.

// let LaregestNum = (arr) => {
// let largest = arr[0];
//     for(let i=1; i < arr.length; i++){
//         if(arr[i] > largest){
//             largest = arr[i]
//         }
//     }
//     return largest;
// };

// 4. How Remove the first element from an array in JavaScript?

// let arr = [5, 6, 7];
// arr = arr.slice(1); 

// 5. Write a Program to use a callback function?

// const cbFunc = (name, callback) => {
//     callback(`hello ${name}`);
// };

// // Define the callback function first
// const myCallback = (message) => {
//     console.log(message);
// };

// // Call cbFunc with a name and the callback
// cbFunc("John", myCallback);
// // Output: "hello John"

function performOperation(num1, num2, callback) {
  const sum = num1 + num2;
  // The callback function is invoked here, passing the result of the operation
  callback(sum); 
}

// Define a callback function to display the result
function displayResult(result) {
  console.log("The sum is:", result);
}

// Call performOperation, passing displayResult as the callback
performOperation(5, 7, displayResult); 
// Expected Output: The sum is: 12

// 6. arrow func

// const add = (a, b) => a + b;
// console.log(add(6, 2));

// 7. Write a Program to add a property to an object?

// const obj = { name: 'Riya' };
// obj.age = 21;
// console.log(obj);

// 8. Write a Program to delete a property from an object?

// const obj = { name: 'Riya', age: 21 };
// delete obj.age;
// console.log(obj);


// Array.reduce() Interview Examples

// Example 1: Basic Sum
const numbers = [1, 2, 3, 4, 5];

const sum = numbers.reduce((accumulator, currentValue) => {
  console.log(`Accumulator: ${accumulator}, Current Value: ${currentValue}`);
  return accumulator + currentValue;
}, 0);

console.log("Sum:", sum); // 15

// Example 2: With different initial value
const sumStartingFrom10 = numbers.reduce((acc, curr) => acc + curr, 10);
console.log("Sum starting from 10:", sumStartingFrom10); // 25

// Example 3: Finding maximum value
const max = numbers.reduce((max, current) => {
  return current > max ? current : max;
}, numbers[0]);

const maxi = arr.reduce((max, current) => { return current > max ? current : max;}, arr[0]);

console.log("Maximum value:", max); // 5

// Example 4: Counting occurrences in an array
const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];

const fruitCount = fruits.reduce((count, fruit) => {
  count[fruit] = (count[fruit] || 0) + 1;
  return count;
}, {});

console.log("Fruit count:", fruitCount); 
// { apple: 3, banana: 2, orange: 1 }

// Example 5: Flattening arrays
const nestedArrays = [[1, 2], [3, 4], [5, 6]];

const flattened = nestedArrays.reduce((flat, current) => {
  return flat.concat(current);
}, []);

console.log("Flattened array:", flattened); // [1, 2, 3, 4, 5, 6]

// Example 6: Grouping objects by a property
const people = [
  { name: 'Alice', age: 25, department: 'Engineering' },
  { name: 'Bob', age: 32, department: 'Marketing' },
  { name: 'Charlie', age: 28, department: 'Engineering' },
  { name: 'David', age: 35, department: 'Marketing' }
];

const groupedByDepartment = people.reduce((groups, person) => {
  const department = person.department;
  if (!groups[department]) {
    groups[department] = [];
  }
  groups[department].push(person);
  return groups;
}, {});

console.log("Grouped by department:", groupedByDepartment);
/* Output:
{
  Engineering: [
    { name: 'Alice', age: 25, department: 'Engineering' },
    { name: 'Charlie', age: 28, department: 'Engineering' }
  ],
  Marketing: [
    { name: 'Bob', age: 32, department: 'Marketing' },
    { name: 'David', age: 35, department: 'Marketing' }
  ]
}
*/

// Example 7: Pipeline with reduce
function pipeline(...functions) {
  return (input) => {
    return functions.reduce((acc, fn) => {
      return fn(acc);
    }, input);
  };
}

// Using the pipeline
const double = x => x * 2;
const addTen = x => x + 10;
const square = x => x * x;

const compute = pipeline(double, addTen, square);
console.log("Pipeline result:", compute(3)); // (3*2+10)^2 = 16^2 = 256

// Example 8: Building a URL with query parameters
const queryParams = {
  name: 'John Doe',
  age: 30,
  occupation: 'developer'
};

const url = Object.entries(queryParams).reduce((url, [key, value], index) => {
  const separator = index === 0 ? '?' : '&';
  return `${url}${separator}${key}=${encodeURIComponent(value)}`;
}, 'https://api.example.com');

console.log("URL with query params:", url);
// https://api.example.com?name=John%20Doe&age=30&occupation=developer


// 9. What will be the output of the given code?

// console.log([1, 2, 3].reduce((a, b) => a + b));//adds numbers in the array, together using the reduce method


// 10. What will be the output of the given code?

// console.log('gfg'.repeat(3));
// //creates a new string by repeating the original string in 3 times

// 11. What will be the output of the given code?
// console.log(1 + '2');
// The code console.log(1 + '2'); adds the number 1 and the string '2'. In JavaScript, when a number and a string are combined with +, the number is converted to a string. Finally, it results in the string '12', which is then prints to the console.

// 12. What will be the output of the given code?
// console.log('6' - 1);
// '6' is a string, so when you use the '-' operator with string and number, JavaScript convert the string to a number automatically which is called type coercion. '6' gets converted to the number 6, then 6 - 1 = 5. So, 5 is the answer.

// Output:

// 5

// 13. What will be the output of the given code?
// console.log(1 === '1');
// '1' is a integer and '1' is a string. Strict equality operator(===) check both the type and the value. They look similar but they have different data type. So =, the answer in false.

// Output:

// false
// 14. What will be the output of the given code?
// 'null' represents the absence of any value and 'undefined' represents a variable that has been declared but not assigned any value. The answer is true because JavaScript treats them equal because of '==' loose equality operator.




// console.log(null == undefined);

// Output
// true

// 15. Write a Program to find a sum of an array?


// const sumArr = (arr) => {
// let sum = 0;
//     for(let i = 0; i < arr.length; i++){
//         sum += arr[i]
//     }
//     return sum
// };


// 16. Write a Program to check if a number is prime or not?

// const primeNum = (arr) => {
//     let prime = [];
//     for(let i = 0; i < arr.length; i++){
//         if(arr[i] % 2 !== 0){ prime.push(arr[i])}
//     };
//     return prime;
// };

// 17. Write a Program to print Fibonacci sequence up to n terms?


// const fibinochi = (n) => {

//     let numFinal = 0, num1 = 0, num2 = 1;

//     for(let i =0; i <= n; i++){
//         numFinal = num1 + num2
//         console.log(numFinal);
//         num1 = num2
//         num2 = numFinal
//     };
// };

// 18. Write a Program to find factorial of a number?

// const factorial = (n) => {
//     let answer = 1;
//     for (let i = 1; i <= n; i++) {
//         answer = i * answer;
//     }
//     return answer;
// };

// 19. Calculate the Power of a Number in JavaScript?

// const power = (power, exponent) => { return power ** exponent };

// 20. Write a Program to print the frequency of elements in an array?

// const frequencyCount = (arr) => {

//      let obj = {};

//     for(let i = 0; i < arr.length; i++){
//          if(obj[arr[i]]){
//              obj[arr[i]] += 1; 
//          } else {
//              obj[arr[i]] = 1;
//          }
//     }
//     return obj;
// };


// 21. Write a Program to count the occurrences of a character in a string in JavaScript?


// const charCount = (word, char) => { return word.toLowerCase().split(char).length - 1 };


// const charCount = (word, char) => {
//     let count = 0;
//     for(let i = 0; i < word.length; i++){
//         if(word[i].toLowerCase() === char){
//             count++
//         } 
//     }
//     return count;
// };


// 24. Write a Program to sort an array in Ascending Order in JavaScript?


// const sortArr = (arr) => {

//     for(let i = 0; i < arr.length; i++){
//         for(let j = i + 1; j < arr.length; j++){
//              if(arr[i] > arr[j])  {
//                  let temp = arr[i];
//                  arr[i] = arr[j];
//                  arr[j] = temp;
//              }            
//         }
//     }
//     return arr;
// }

// 25. write a Program to sort an array in Descending Order in JavaScript?


// const sortArrDesc = (arr) => {
    
//     for(let i = 0; i < arr.length - 1; i++){
//         for(let j = i + 1; j < arr.length - 1 - i; j++){
//              if(arr[i] < arr[j + 1])  {
//                  let temp = arr[i];
//                  arr[i] = arr[j + 1];
//                  arr[j + 1] = temp;
//              }            
//         }
//     }
//     return arr;
// }


// 26. Write a Program to merge two arrays in JavaScript?


// function mergeArrays(arr1, arr2) {
//     // this method merges all the elements 
//     // of arr2 at the end of arr1.
//     return arr1.concat(arr2);
// }

// console.log(mergeArrays([5, 6], [7, 8]));



// 27. Find the Intersection of Two Arrays in JavaScript?



// const findSameValinTwoArr = (arr1, arr2) => { const set2 = new Set(arr2); return arr1.filter((i) => set2.has(i))};



// 28. Find the Union of Two Arrays in JavaScript?

// const unionArr = (Arr1, Arr2) => { return [...new Set([...Arr1, ...Arr2])]};

// 30. Write a Program to find the minimum value in an array in JavaScript?

// const FIndMinValInArr = (Arr) => {

//     let minVal = Arr[0];

//     for(let i = 0; i < Arr.length; i++){
//         if(Arr[i] < minVal){
//             minVal = Arr[i]
//         }
//     }
//     return minVal;
// };


// function findMin(arr) 
// {
//   return Math.min(...arr);// find minimum value
// }

// console.log(findMin([5, 10, -1, 8]));


// 31. Check if a String Contains Another String in JavaScript?


// function containsSubstring(str, substring) {
// //searches for the substring within str
// return str.indexOf(substring) !== -1;
// }

// console.log(containsSubstring('GeeksForGeeks', 'For'));

// 33. Find the Longest Word in a String in JavaScript?

// const longestWord = (line) => {
//     let words = line.split(" ");
//     let word = words[0];
//     let longestWord = "";
//     console.log(words,"words")
//     console.log(word,"word")
    
//     for(let i = 0; i < words.length; i++){
//         if(word.length < words[i].length){
//             longestWord = words[i]
//        };
//     };
    
//     return longestWord
// };


// 34. Capitalize the First Letter of Each Word in a Sentence in JavaScript?

// const captFirstChar = (sentence) => {
//     let words = sentence.split(" ")

//     for(let i = 0; i < words.length; i++){
//         words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
//     }
//     return words.join(" ");
// };

// Convert an Array of Strings to Uppercase in JavaScript?

// ['g', 'f', 'g']

// const ArrofStrToCap = (arr) => {
// const result = [];
//     for (let i = 0; i < arr.length; i++){
//         result.push(arr[i].toUpperCase());
//     }
//     return result;
// };

// 36. Write a Program to reverse an array in JavaScript?

// const reverseArr = (arr) => {

// let reverseArr = [];

//     for(let i = arr.length - 1; i >= 0; i--){
//         reverseArr.push(arr[i])
//     }
//     return reverseArr;
// };

// 38. Remove falsy Values from an array in JavaScript?

// const removeFalsyValinArr = (arr) => {

//     const removed = [];

//     for(let i = 0; i < arr.length; i++){

//         if(arr[i]){
//           removed.push(arr[i])
//         }
        
//     }
//     return removed
// };

// 41. Use the map function on an array in JavaScript?



// 42. Reverse a string without using built-in reverse.


// const reverseSTR = (str)=> {
//     let revstr = "";

//     for(let i = 1; i <= str.length; i++) {
//         console.log(str[str.length - i]);
//         revstr += str[str.length - i]
//     }
//     return revstr;
// };


// 43.  Find the second largest element in an array


// function secondLargest(arr) {
//     if (arr.length < 2) return null;

//     let largest = arr[0];
//     let secondLargest = null;

//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] > largest) {
//             secondLargest = largest;
//             largest = arr[i];
//         } else if (arr[i] < largest) {
//             if (secondLargest === null || arr[i] > secondLargest) {
//                 secondLargest = arr[i];
//             }
//         }
//     }

//     return secondLargest;
// }

// // Example usage:
// console.log(secondLargest([3, 1, 4, 2])); // Output: 3


// const secoundLargestNum = (arr) => {
// let maxLargeNum = arr[0];
// let secoundLargest = null;
// for(let i = 1; i < arr.length; i++){
// if(maxLargeNum < arr[i]){
// secoundLargest = maxLargeNum;
// maxLargeNum = arr[i]
//     console.log(maxLargeNum, "MAX")
// } else if (arr[i] < maxLargeNum) {
//     if (secoundLargest === null || arr[i] > secoundLargest) {
//         secoundLargest = arr[i];
//         console.log(arr[i], "arr[i]");
//     }
// }
// }
// return secoundLargest;
// };



