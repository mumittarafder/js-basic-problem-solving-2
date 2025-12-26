const person = {
    name: 'sadar uddin',
    age: 25,
    salary: 25000,
    profession: 'web developer',
    married: true,
    'fav places': ['bandorban', 'shundorban', 'khagrachori'],
    
}

// Different ways to access and change values

person.salary = 35000;
person['profession'] = 'farmer';
person['fav places'] = ['papaya', 'canada', 'helsinki'];

const status = 'married';
console.log(person[status]);

// console.log(person);

const propName = 'profession';
person[propName] = 'dev ops';
console.log(person[propName]);