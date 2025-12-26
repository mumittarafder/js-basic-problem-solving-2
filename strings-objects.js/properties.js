const person = {
    name: 'sadar uddin',
    age: 25,
    salary: 25000,
    profession: 'web developer',
    married: true,
    'fav places': ['bandorban', 'shundorban', 'khagrachori'],
    
}


//DOT NOTATION
// Access object properties by using dot notation
// You can't access properties by dot notation when it has space/'-'/:  or any special character. look at 'fav places' example. You have to use 'Bracket Notation' to get the property value.



// console.log(person.profession);

const income = person.salary;
// console.log(income);


// Bracket Notation
// Use third bracket to get object properties

console.log(person['age']);

const boyos = person['age'];
console.log(boyos);
console.log(person['fav places']);