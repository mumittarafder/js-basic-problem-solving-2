const price = 1000;

if(price >= 5000){
    const discount = price * .10;
    // console.log(discount);
    const payAmount = price - discount;
    console.log(payAmount);
}
else if(price > 2000){
    const discount = price * .05;
    const payAmount = price - discount;
    console.log(payAmount);
}
else{
    console.log(price);
}