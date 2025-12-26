// write an arrow function where it will do the following
// 1. It will take an array where the elements will be the name of your friends.
// 2. Check if the length of each element is even, push elements with even length to a new array and return the result.


// const friendsArr = ["mohammad", "arif", "kamala", "haris", "Elon", "musk", "jamala"];
// const newArr = [];

// const findEven = () => {
//     for(const f of friendsArr){
//         if(f.length % 2 === 0){
//             newArr.push(f);  
                 
//         }
//     }
//     return newArr; 
// }

// findEven();
// console.log(newArr);




// Write an arrow function where it will do the following 

// 1. square each array Element
// 1. Calculate the sum of the squared elements.
// 1. Return the average of the sum of the squared elements.

// print the results.

// const numbers = [2, 4, 3];


// const squareNum = () => {
//     let sum = 0;

//     for(const num of numbers){
//         let square = num ** 2;
//         sum = sum + square;

//     }
//     return sum/numbers.length;
// }
// console.log(squareNum().toFixed(2));


// Write an arrow function where it will do the following:

// a) It will take two array inputs
// b) Combine the two arrays and assign them in a new array
// c) Find the maximum number from the new array and return the result

// Print the result.

// const arr1 = [23, 34, 11, 12, 33];
// const arr2 = [17, 44, 22, 19, 18];


// const mergeArr = () => {
//     const newArr = [...arr1, ...arr2];
//     const maxNum = Math.max(...newArr);
//     console.log(maxNum);
// }
// mergeArr();