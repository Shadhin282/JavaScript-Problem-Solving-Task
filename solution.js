// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.

// Example:

// Input: "hello"
// Output: "olleh"

// Solution : 
const reverse = (str) => {
    if (typeof str !== 'string') {
        return "send string text"
    }
    let reverse = '';
    for (const i in str){
        // reverse += str[i] ;
       
        // console.log(i)
         reverse = str[i] + reverse
        
    }
    return reverse;
    //  str.sort((a,b)=>b-a)
}

// console.log(reverse('hello'))

// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

// Example:

// Input: "programming"
// Output: 3

// Solution:

const vowelCount = (string) => {
    if (typeof string !== 'string') {
        return "send string text"
    }
    let count = 0;
    let str = string.toLowerCase()
    for (let i in str) {
        
        if (str[i] === 'a'||str[i]=== 'e'||str[i]==='i'|| str[i]==='o'|| str[i]==='u') {
            count ++
        }
    }
    return count;
}

// console.log(vowelCount("Programming"))

// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).

// Example:

// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

// Solution:

const palindromeChecking = (str) => {
    if (typeof str !== 'string') {
        return "send string text"
    }
    const string = str.toLowerCase()
    let reverse = ""
    for (const i in string) {
        reverse = string[i] + reverse;
        
    }
    if (string === reverse) {
        return true;
    }else{
        return false;
    }
}

// console.log(palindromeChecking('Hello'))

// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.

// Example:

// Input: [5, 1, 9, 3]
// Output: 9

// Solution : 
const maxNum = (arr) => {
    if (!Array.isArray(arr)) {
        return "provide number in array"
    } 
    let max = arr[0]
    for (const i in arr) {
        if (typeof arr[i] !== "number") {
            return "Number should be in array"
        }
        
            if (arr[i] > max) {
                 max = arr[i]
            }
        
        
        
    }
    return max
}

// console.log(maxNum([5, 1, 9, 3]))

// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

// Example:

// Input: [1, 2, 2, 3, 4, 4]
// Output: [1, 2, 3, 4]

// Solution :

const removeDuplicates=(arr)=> {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    let isDuplicate = false;

    for (let j = 0; j < result.length; j++) {
      if (arr[i] === result[j]) {
        isDuplicate = true;
        break;
      }
    }

    if (!isDuplicate) {
      result.push(arr[i]);
    }
  }

  return result;
}

// Example
// console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));


// console.log(removeDuplicates([1,2,3,4,4]))

// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

// Example:

// Input: [1, 2, 3, 4]
// Output: 10

const sumArray=(arr)=> {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return sum;
}

// Example
// console.log(sumArray([1, 2, 3, 4])); // 10

// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.

// Example:

// Input: [1, 2, 3, 4, 5, 6]
// Output: [2, 4, 6]

// solution:

const findEvenNumbers=(arr)=> {
  let evens = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evens.push(arr[i]);
    }
  }

  return evens;
}

// Example
// console.log(findEvenNumbers([1, 2, 3, 4, 5, 6])); // [2, 4, 6]

// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

// Example:

// Input: "hello world"
// Output: "Hello World"

// Solution: 

const capitalizeWords=(str) =>{
  let words = str.split(" ");
  let result = [];

  for (let i = 0; i < words.length; i++) {
    let word =
      words[i][0].toUpperCase() + words[i].slice(1);
    result.push(word);
  }

  return result.join(" ");
}

// Example
// console.log(capitalizeWords("hello world")); // "Hello World"

// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.

// Example:

// Input: 5
// Output: 120

// Solution :

const factorial = (num)=>{
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }

  return result;
}

// Example
// console.log(factorial(5)); // 120

// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.

// Example:

// For multiples of 3, print "Ping"
// For multiples of 5, print "Pong"
// For multiples of both 3 and 5, print "PingPong"
// If the number is not a multiple of 3 or 5, print the number itself
// Example Output:

// 1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16 …..

// Solution :

const pingPong=()=> {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}

// Run
// pingPong();

// console.log(factorial(5)); console.log(factorial(5));

console.log(reverse('hello'))
console.log(vowelCount("Programming"))
console.log(palindromeChecking('Hello'))
console.log(palindromeChecking('madam'))
console.log(maxNum([5, 1, 9, 3]))
console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));
console.log(sumArray([1, 2, 3, 4])); // 10
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));
console.log(factorial(5));
pingPong();






