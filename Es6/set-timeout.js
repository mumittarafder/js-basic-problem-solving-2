// console.log(1);
// console.log(2);
// console.log(3);

// // setTimeout(() => console.log(4), 4000);

// // setTimeout(() => {
// //     console.log(4)
// // }, 3000)

// console.log(5);
// console.log(6);
// console.log(7);

let num = 0;
const countdown = setInterval(() => {
    num++;
    if (num >= 5) {
        clearInterval(countdown);
    }
    console.log(num)

}, 1000);