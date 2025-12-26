const school = 'RAJ UK Uttara Model School'

console.log(school.toUpperCase());

const subject = 'Chemistry';
const book = 'chemistry';

if(subject.toLowerCase() === book.toLowerCase()){
    console.log('I am reading book aibar poira fatai felbo')
}
else{
    console.log('Hudai hudai pristha ultai')
}


// Trim
// *** Trim only helps removing white space before or after a word not inside a word

const drink = ' wat er';
const liquid = '   water';

if(drink.trim() === liquid.trim()){
    console.log('panir opor nam jibon');
}
else{
    console.log('somudrer pani khaw');
}