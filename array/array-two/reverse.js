const numbers = [1, 34, 454, 4534, 4654, 23, 35];

    // const reverse_num = numbers.reverse();
    // console.log(reverse_num);



const reverse_num2 = [];  // empty to box to keep the value of reverser number
for(const num of numbers){
    // console.log(num);
    reverse_num2.unshift(num);  // go into reverse_num2 and put the value of reverse num value.
}
console.log(reverse_num2);

const veges = ['apple', 'spinach', 'orange', 'banana'];
const reverse_vege = [];

for(const vege of veges){
    reverse_vege.unshift();
}

console.log(reverse_vege);