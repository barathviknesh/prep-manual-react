// 1. How do you remove duplicates from an array?
// let arr = [1, 2, 2, 3, 4, 4, 5];

const removeDuplicate = (arr) => {
    arr.filter((item, index, self) => { return self.indexOf(item) == index })
}

const removeDuplicateInArr = (arr) => { return [...new Set(arr)] };

const FindDuplicate = (arr) => {
    arr.filter((item, index, self) => { return self.indexOf(item) !== index })
}

const removeDuplicateInforloop = (arr) => {
    let org = [];
    for (let i = 0; arr.length > i; i++) {
        if (!org.includes(arr[i])) { org.push(arr[i]) }
    }
    return org;
};

const findDuplicateInforloop = (arr) => {
    let org = [];
    let duplicate = [];
    for (let i = 0; arr.length > i; i++) {
        if (!org.includes(arr[i])) { org.push(arr[i]) } else {
            duplicate.push(arr[i])
        }
    }
    return duplicate;
};

// 2. How do you check if an array contains a specific value (e.g., 3)?
// let arr = [1, 2, 3, 4, 5];

const findSpecificValueArr = (arr, value) => { return arr.includes(value) };

const findSpecificValueInArr = (arr, value) => { return arr.find(item => item == value) };

const findSpecificValueIArr = (arr, value) => {

    for (let i = 0; arr.length > i; i++) {
        if (arr[i] === value) {
            return true
        } else {
            false
        }
    }
};

// 3. How do you find the intersection of two arrays?
// let arr1 = [1, 2, 3, 4];
// let arr2 = [3, 4, 5, 6];

const intersection = (arr1, arr2) => arr1.filter(item => arr2.includes(item));

const intersectionWithSet = (arr1, arr2) => {
    const set2 = new Set(arr2);
    return arr1.filter(item => set2.has(item));
};
// Example usage:
console.log(intersectionWithSet([1, 2, 3, 4], [3, 4, 5, 6])); // Output: [3, 4]

const intersectionForLoop = (arr1, arr2) => {
    let result = [];
    for (let i = 0; i < arr1.length; i++) {
        if (arr2.includes(arr1[i]) && !result.includes(arr1[i])) {
            result.push(arr1[i]);
        }
    }
    return result;
};
// Example usage:
console.log(intersectionForLoop([1, 2, 3, 4], [3, 4, 5, 6])); // Output: [3, 4]

// 4. How do you flatten a nested array (e.g., [1, [2, [3, 4]]])?
// let arr = [1, [2, [3, 4]], 5];

const flatNestedArr = (arr) => { return arr.flat(Infinity) };

// 5. How do you reverse an array without using the built-in reverse() method?
// let arr = [1, 2, 3, 4, 5];

// .reverse()

let reverseArr = (arr) => {
    let reverse = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        reverse.push(arr[i]);
    }
    return reverse;
};



// 6. How do you find the maximum and minimum values in an array?
// let arr = [12, 45, 7, 22, -3];

const minmum = (arrs) => {
    let min = arrs[0];
    for (let i = 0; arrs.length > i; i++) {
        if (arrs[i] < min) {
            min = arrs[i]
        }
    }
    return min
};

// 7. How do you sum all numbers in an array?
// let arr = [2, 4, 6, 8];

const sumAllNum = (arr) => {

    return arr.reduce((acc, curr) => { return curr + acc }, 0)
};

const sumAllNumForLoop = (arr) => {
    let sum = 0;
    for (let i = 0; arr.length > i; i++) {
        sum += arr[i];
    }
    return sum;
};

const sumAllNumForEach = (arr) => {
    let sum = 0;
    arr.forEach((item) => sum += item) // map
    return sum
};



// 8. How do you sort an array of numbers in ascending and descending order?
// let arr = [5, 2, 9, 1, 5, 6];

// 9. How do you remove falsy values from an array?
// let arr = [0, 1, false, 2, '', 3, null, 'a'];

// 10. How do you merge two arrays and remove duplicates?
// let arr1 = [1, 2, 3];
// let arr2 = [2, 3, 4];

const ar = [...new Set([...arr1, ...arr2])];

const removeDupAndMerge = (arr1, arr2) => {

    let result = [...arr1];

    arr2.map((item) => {
        if (!result.includes(item)) {
            result.push(item)
        }
    })

    return result;

};

// 11. How do you find the second largest number in an array?
// let arr = [10, 5, 8, 12, 7];
const secoungLarge = () => { return arr.sort((a, b) => b - a)[1] };

const secound = (arr) => {
    let max = Math.max(...arr)
    let result = arr.filter((item) => item !== max);
    return Math.max(result);
}

// 12. How do you count the occurrences of each element in an array?
// let fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];

const frequencyCount = (arr) => {

    let obj = {};

    for (let i = 0; arr.length > i; i++) {

        if (obj[arr[i]]) {
            obj[arr[i]] += 1
        } else {
            obj[arr[i]] = 1
        }

    }

    return obj

};

const frequencyCountReduce = (arr) => {
    return arr.reduce((acc, curr) => {
        acc[curr] = (acc[curr] || 0) + 1;
        return acc;
    }, {});
};


// 13. How do you split an array into chunks of a specific size (e.g., size 2)?
// let arr = [1, 2, 3, 4, 5, 6];

// 14. How do you find all pairs in an array whose sum equals a given number (e.g., 7)?
// let arr = [1, 2, 3, 4, 5, 6];

// 15. How do you rotate an array by k positions (e.g., k = 2)?
// let arr = [1, 2, 3, 4, 5];

// --- Object Questions ---

// 16. How do you clone an object?
// let obj = { a: 1, b: 2 };
const cloneWithAssign = (obj) => Object.assign({}, obj);
const cloneWithSpread = (obj) => ({ ...obj });
const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

// 17. How do you merge two objects?
// let obj1 = { a: 1, b: 2 };
// let obj2 = { b: 3, c: 4 };
const mergeWithAssign = (obj1, obj2) => Object.assign({}, obj1, obj2);
// Method 2: Using spread operator
const mergeWithSpread = (obj1, obj2) => ({ ...obj1, ...obj2 });

// 18. How do you check if an object has a specific property (e.g., 'name')?
// let person = { name: 'John', age: 30 };

// 19. How do you iterate over the keys and values of an object?
// let car = { brand: 'Toyota', model: 'Camry', year: 2020 };

// 20. How do you convert an object to an array of key-value pairs and vice versa?
// let obj = { x: 10, y: 20 };
// let arr = [['x', 10], ['y', 20]];

// 21. How do you remove a property from an object (e.g., 'age')?
// let person = { name: 'John', age: 30, city: 'Delhi' };

// 22. How do you check if two objects are equal (shallow comparison)?
// let obj1 = { a: 1, b: 2 };
// let obj2 = { a: 1, b: 2 };

// 23. How do you get the number of properties in an object?
// let obj = { a: 1, b: 2, c: 3 };

// 24. How do you create a deep copy of a nested object?
// let obj = { a: 1, b: { c: 2 } };

// 25. How do you update a nested property in an object?
// let obj = { user: { name: 'Alice', age: 25 } };

// 26. How do you invert the keys and values of an object?
// let obj = { a: 1, b: 2, c: 3 };

// 27. How do you group an array of objects by a property (e.g., 'department')?
// let people = [
//   { name: 'Alice', department: 'HR' },
//   { name: 'Bob', department: 'Engineering' },
//   { name: 'Charlie', department: 'HR' }
// ];

// 28. How do you filter object properties based on a condition (e.g., value > 2)?
// let obj = { a: 1, b: 3, c: 2, d: 4 };

// 29. How do you freeze an object so it can’t be modified?
// let obj = { a: 1, b: 2 };

// 30. How do you find the property with the maximum value in an object?
// let scores = { Alice: 82, Bob: 91, Charlie: 88 };




// 1. How do you check if a string contains a specific substring?
// let str = "Hello World";

const checkSpecificSubString = (str, sub) => { return str.includes(sub) };

const checkSub = (str, sub) => { return new RegExp(sub).test(str) };

// 2. How do you convert a string to uppercase and lowercase?
// let str = "Hello World";

const caseControl = (str) => {
    return {
        "lowerCase": str.toLowerCase(),
        "toUpperCase": str.toUpperCase()
    }
};

// 3. How do you reverse a string?
// let str = "JavaScript"; .reverse();

const reverSTR = (str) => {
    let reverse = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reverse += str[i]
    }
    return reverse
}

const reverArray = (str) => {
    let reverse = [];

    for (let i = str.length - 1; i >= 0; i--) {

        reverse.push(str[i])

    }

    return reverse
}

// 4. How do you check if a string is a palindrome?
// let str = "racecar";

const palindrome = (str) => str === str.split("").reverse().join("");

// 5. How do you count the number of occurrences of a substring in a string?
// let str = "hello hello world";

const subStrCount = (str, sub) => { return str.split(sub).length - 1 };

// 6. How do you remove whitespace from the beginning and end of a string?
// let str = "   Hello World   ";

// str.trim()

// 7. How do you split a string into an array of words?
// let str = "Hello World JavaScript";

// str.split(" ");

// 8. How do you capitalize the first letter of each word in a string?
// let str = "hello world";

const cap = (str) => { str.split(" ").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" "); }

// 9. How do you replace all occurrences of a substring in a string?
// let str = "Hello World. Hello Everyone.";

const replaceAllOccurrences1 = (str, substr, replacement) => {
    return str.replaceAll(substr, replacement);
};


// 10. How do you extract a substring from a string?
// let str = "JavaScript is awesome";

// 11. How do you check if a string starts with or ends with a specific substring?
// let str = "Hello World";

// 12. How do you convert a string to a number?
// let str = "42";

const convertSTN = (str) => { return JSON.parse(str); }

// 13. How do you find the index of a substring in a string?
// let str = "Hello World";

// 14. How do you concatenate strings?
// let str1 = "Hello";
// let str2 = "World";

// 15. How do you check if a string is empty or contains only whitespace?
// let str = "   ";

// 16. How do you remove all non-alphanumeric characters from a string?
// let str = "Hello, World! 123";

// 17. How do you convert a string to camelCase?
// let str = "hello world";

// 18. How do you check if two strings are anagrams?
// let str1 = "listen";
// let str2 = "silent";

// 19. How do you truncate a string to a specific length and add ellipsis?
// let str = "This is a very long string that needs to be truncated";

// 20. How do you convert a string to title case?
// let str = "hello world javascript";

// 21. How do you count the number of words in a string?
// let str = "Hello World JavaScript";

// 22. How do you repeat a string multiple times?
// let str = "Hello";

// 23. How do you pad a string to a specific length?
// let str = "42";

// 24. How do you check if a string contains only digits?
// let str = "12345";

// 25. How do you find the longest word in a string?
// let str = "The quick brown fox jumps over the lazy dog";

// 26. How do you convert a string to snake_case?
// let str = "helloWorld";

// 27. How do you encode/decode a string to/from Base64?
// let str = "Hello World";

// 28. How do you find and remove duplicate characters from a string?
// let str = "programming";

// 29. How do you check if a string is a valid email address?
// let str = "user@example.com";

// 30. How do you format a number as a currency string?
// let num = 1234.56;
