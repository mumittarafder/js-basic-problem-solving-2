/****
 * Problem: Library Membership and Late Fee Calculator
    If the member's age is less than 18: They get a free membership and no late fee is applied.

    If the member's age is between 18 and 60: They get a regular membership and have to pay a late  fee of 20 tk per day if they return the book late.

    If the member's age is greater than 60: They get a senior membership and enjoy a 20% discount on the late fee.

Additional conditions:

    Late fee logic: If the member returns the book more than 5 days late, they will have to pay the late fee for each day late.


 */

let age = 61;
let lateFee = 20;
let dayLate = 0;

if(age < 18){
    console.log("Free membership and no late fee");
}
else if(age >= 18 && age <= 60 && dayLate > 0){
    console.log("regular membershiip " + (lateFee * dayLate));
}
else if(age > 60 && dayLate > 0){
    console.log("senior membership " + (.8 * (lateFee * dayLate)));
}
else if(dayLate > 5){
    console.log(lateFee * dayLate);
}