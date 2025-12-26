const sentence = 'I am learning web dev';

//for..of loop

/*
Basic structure of for...of loop

for (const item of iterable) {
  // Code to execute for each item
}

*/

let reverse = '';

for(const letter of sentence){
    // console.log(letter);

    reverse = letter + reverse;
    // console.log(reverse);

}
// console.log(reverse);


// reverse using for loop

let rev = '';
for(i = 0; i < sentence.length; i++){
    // console.log(i);
    // console.log(sentence[i]);

    const letter = sentence[i];
    rev = letter + rev; 
}
// console.log(rev);

// Shortcut

// ***  const reversed = sentence.reverse();

//   try console.log this line to find an error becuase Strings in JavaScript do not have a .reverse() method.

/* 
     The .reverse() method is only available for arrays, not for strings.

     .split(''):

     This method splits the string into an array of characters.

     For example, 'I am learning web dev' would become:

*/

const reversed = sentence.split('').reverse().join('');
console.log(reversed);