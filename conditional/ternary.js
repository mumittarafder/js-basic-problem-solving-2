// ternary operator --> three parts ( condition, ? , truthy/falsy)

// The conditional (ternary) operator is the only JavaScript operator that takes three operands: a condition followed by a question mark ( ? ), then an expression to execute if the condition is truthy followed by a colon ( : ), and finally the expression to execute if the condition is falsy.

/* 

condition ? do something when it is true, do something if it is false


*/

// const age = 20;

// if(age >= 18){
//     console.log("you can vote")
// }
// else{
//     console.log("ghumai thako")
// }

// simple ternary operation

// age >= 18 ? console.log("vote dio"): console.log("ghumai thako");

let price = 500;
const isLeader = false;

if(isLeader === true){
    price = 0;
}
else{
    price = price + 100;
}
console.log(price);


// price = isLeader === true ? 0 : price + 100;
// console.log(price);


price = isLeader === true ? 0 : price + 100;




// semi advance ternary:

if(isLeader === true){
    if(price > 1000){
        price = price/2;
    }
    else{
        price = 0;
    }
}
else{
    price = price + 1000;
}
console.log(price);



price = isLeader === true ? price > 1000 ? price /2 : 0 : price + 1000;

price = isLeader === true ? 
        price > 1000 ? 
            price /2 : 0 
        : price + 1000;