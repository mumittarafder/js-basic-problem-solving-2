let student = {
    name: 'Ariana Grande',
    age: 21,
    city: 'Gaibandha',
    isStudent: true
};

let number = 0;

for(let stu in student){
    
    number++;
  
};

console.log(number); 



/*


| Code inside loop                         | Explanation                                | Output        |
|------------------------------------------|--------------------------------------------|---------------|
| `number++; console.log(number);`         | Increments first, then logs                | `1 2 3 4`     |
| `console.log(number); number++;`         | Logs first, then increments                | `0 1 2 3`     |
| `console.log(number++);`                 | Logs current, then increments              | `0 1 2 3`     |
| `console.log(++number);`                 | Increments first, then logs                | `1 2 3 4`     |

*/