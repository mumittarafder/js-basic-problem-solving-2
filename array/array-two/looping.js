/* 
* Looping technique

* For loop
* While loop
* Do while --> 
* for...of --> array loop
* for...in --> object loop

*/

const friends = ['elon', 'Bill', 'buffet', 'steve'];

for(friend of friends){
    // console.log(friend);
}

// for(i = 0; i < friends.length; i++){
//     // console.log(i, friends[i]);
// }

let i = 0;
while(i < friends.length){
    
    console.log(friends[i]);
    i++;
}

let numbers = [1, 2323,3343, 4354,6576,35443,45, 45345];
let n = 0;

while(n < numbers.length){
    console.log(numbers[n]);
    n++;
}
