const address = 'andorkilla';

// Slice has starting point of a string + end point of a string mentioned by number

const postcode = address.slice(2,5);
// console.log(postcode);


// SPLIT
// you can make string as in array by making split

const sentence = 'I am a good developer';
// console.log(sentence.split());
// console.log(sentence.split('')); // no white space
// console.log(sentence.split(' ')); // white space between quotation mark
// console.log(sentence.split('o')); // split by letter 'O', because of letter split it omits the letter.


const friendsStr = 'karim, rahim, farid, rony, kamal, jamal';
const friends = friendsStr.split(',');
// console.log(friends);

//JOIN

const realFriend =[ 'karim', 'rahim', 'farid', 'rony', 'kamal', 'jamal'];
// console.log(realFriend);
// console.log(realFriend.join('|'));

console.log(realFriend.join('-'));
