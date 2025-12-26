let num = 1;
while (num <= 100){
    console.log(num);
    num++;

    if(num % 3){
        console.log("Fizz")
    }
    else if(num % 5){
        console.log("Buzz")
    }
    else if(num % 3 === 0 && num % 5 === 0){
        console.log("FizzBuzz");
    }
    else console.log("NoBuzz");
}