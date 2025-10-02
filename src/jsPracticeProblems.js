/**
 * JavaScript Practice Problems and Solutions
 * This file contains solutions to various JavaScript programming problems
 * Created: September 22, 2025
 */

// Problem 1: Reverse a string
const reverseString = (str) => {
  return str.split("").reverse().join("");
};

// Problem 2: Check if a string is a palindrome
const isPalindrome = (str) => {
  return str === str.split("").reverse().join("");
};

// Problem 3: Find the largest number in an array
const findLargestNumber = (arr) => {
  let largest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
};

// Problem 4: Remove the first element from an array
const removeFirstElement = (arr) => {
  return arr.slice(1);
};

// Problem 5: Use a callback function
const useCallback = (name, callback) => {
  callback(`hello ${name}`);
};

// Problem 6: Arrow function example
const add = (a, b) => a + b;

// Problem 7: Add a property to an object
const addPropertyToObject = (obj, propName, propValue) => {
  obj[propName] = propValue;
  return obj;
};

// Problem 8: Delete a property from an object
const deletePropertyFromObject = (obj, propName) => {
  delete obj[propName];
  return obj;
};

// Problem 9: Sum array elements using reduce
const sumArrayWithReduce = (arr) => {
  return arr.reduce((a, b) => a + b);
};

// Problem 10: Repeat a string multiple times
const repeatString = (str, times) => {
  return str.repeat(times);
};

// Problem 11: Type coercion with addition
const addNumberAndString = () => {
  return 1 + '2'; // Returns '12'
};

// Problem 12: Type coercion with subtraction
const subtractStringFromNumber = () => {
  return '6' - 1; // Returns 5
};

// Problem 13: Strict equality check
const strictEqualityCheck = () => {
  return 1 === '1'; // Returns false
};

// Problem 14: Null and undefined equality
const nullUndefinedEquality = () => {
  return null == undefined; // Returns true
};

// Problem 15: Find sum of an array
const sumArray = (arr) => {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
};

// Problem 16: Find prime numbers in an array
const findPrimeNumbers = (arr) => {
  const isPrime = (num) => {
    if (num <= 1) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;
    
    let i = 5;
    while (i * i <= num) {
      if (num % i === 0 || num % (i + 2) === 0) return false;
      i += 6;
    }
    return true;
  };
  
  return arr.filter(num => isPrime(num));
};

// Problem 17: Print Fibonacci sequence up to n terms
const fibonacci = (n) => {
  let results = [0, 1];
  for (let i = 2; i <= n; i++) {
    results.push(results[i - 1] + results[i - 2]);
  }
  return results.slice(0, n);
};

// Problem 18: Find factorial of a number
const factorial = (n) => {
  let answer = 1;
  for (let i = 1; i <= n; i++) {
    answer = i * answer;
  }
  return answer;
};

// Problem 19: Calculate the power of a number
const power = (base, exponent) => {
  return base ** exponent;
};

// Problem 20: Count frequency of elements in an array
const frequencyCount = (arr) => {
  let obj = {};
  for (let i = 0; i < arr.length; i++) {
    if (obj[arr[i]]) {
      obj[arr[i]] += 1;
    } else {
      obj[arr[i]] = 1;
    }
  }
  return obj;
};

// Problem 21: Count occurrences of a character in a string
const charCount = (word, char) => {
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    if (word[i].toLowerCase() === char.toLowerCase()) {
      count++;
    }
  }
  return count;
};

// Problem 24: Sort array in ascending order
const sortArrayAscending = (arr) => {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] > arr[j]) {
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }
  }
  return arr;
};

// Problem 25: Sort array in descending order
const sortArrayDescending = (arr) => {
  const sortedArr = [...arr];
  for (let i = 0; i < sortedArr.length; i++) {
    for (let j = i + 1; j < sortedArr.length; j++) {
      if (sortedArr[i] < sortedArr[j]) {
        let temp = sortedArr[i];
        sortedArr[i] = sortedArr[j];
        sortedArr[j] = temp;
      }
    }
  }
  return sortedArr;
};

// Problem 26: Merge two arrays
const mergeArrays = (arr1, arr2) => {
  return arr1.concat(arr2);
};

// Problem 27: Find intersection of two arrays
const findIntersection = (arr1, arr2) => {
  const set2 = new Set(arr2);
  return arr1.filter((i) => set2.has(i));
};

// Problem 28: Find union of two arrays
const findUnion = (arr1, arr2) => {
  return [...new Set([...arr1, ...arr2])];
};

// Problem 30: Find minimum value in an array
const findMinimumValue = (arr) => {
  let minVal = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < minVal) {
      minVal = arr[i];
    }
  }
  return minVal;
};

// Alternative method using Math.min
const findMin = (arr) => {
  return Math.min(...arr);
};

// Problem 31: Check if a string contains a substring
const containsSubstring = (str, substring) => {
  return str.indexOf(substring) !== -1;
};

// Problem 33: Find the longest word in a string
const findLongestWord = (line) => {
  const words = line.split(" ");
  let longestWord = "";
  
  for (let i = 0; i < words.length; i++) {
    if (words[i].length > longestWord.length) {
      longestWord = words[i];
    }
  }
  
  return longestWord;
};

// Problem 34: Capitalize first letter of each word in a sentence
const capitalizeFirstLetter = (sentence) => {
  const words = sentence.split(" ");
  
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
  }
  
  return words.join(" ");
};

// Problem 35: Convert an array of strings to uppercase
const convertArrayToUppercase = (arr) => {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(arr[i].toUpperCase());
  }
  return result;
};

// Problem 36: Reverse an array
const reverseArray = (arr) => {
  const reversedArr = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    reversedArr.push(arr[i]);
  }
  return reversedArr;
};

// Problem 38: Remove falsy values from an array
const removeFalsyValues = (arr) => {
  const removed = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i]) {
      removed.push(arr[i]);
    }
  }
  return removed;
};

// Problem 42: Reverse a string without using built-in reverse
const reverseStringManually = (str) => {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
};

// Problem 43: Find the second largest element in an array
const findSecondLargest = (arr) => {
  if (arr.length < 2) return null;

  let largest = arr[0];
  let secondLargest = null;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      secondLargest = largest;
      largest = arr[i];
    } else if (arr[i] < largest) {
      if (secondLargest === null || arr[i] > secondLargest) {
        secondLargest = arr[i];
      }
    }
  }

  return secondLargest;
};

// Export all functions so they can be used elsewhere if needed
export {
  reverseString,
  isPalindrome,
  findLargestNumber,
  removeFirstElement,
  useCallback,
  add,
  addPropertyToObject,
  deletePropertyFromObject,
  sumArrayWithReduce,
  repeatString,
  addNumberAndString,
  subtractStringFromNumber,
  strictEqualityCheck,
  nullUndefinedEquality,
  sumArray,
  findPrimeNumbers,
  fibonacci,
  factorial,
  power,
  frequencyCount,
  charCount,
  sortArrayAscending,
  sortArrayDescending,
  mergeArrays,
  findIntersection,
  findUnion,
  findMinimumValue,
  findMin,
  containsSubstring,
  findLongestWord,
  capitalizeFirstLetter,
  convertArrayToUppercase,
  reverseArray,
  removeFalsyValues,
  reverseStringManually,
  findSecondLargest
};
