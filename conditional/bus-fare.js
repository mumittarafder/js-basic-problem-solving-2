/***

Ticket fare Calculator
    - Children (age < 10): free
    - Students get a 50% discount
    - Senior citizens (age >= 60) gets a 15% Discount
    - Otherwise Regular ticket fare 800 tk
*/


let ticketFare = 800;
let age = 20;
let isStudent = false;

if(age < 10){
    console.log("free");
}else if(isStudent === true){
    console.log(ticketFare * .50 + 'tk');
}else if(age >= 60){
    console.log(ticketFare * .15 + 'tk');
}else{
    console.log("800 tk");
}



