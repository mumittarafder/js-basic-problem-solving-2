// includes - it checks if something exists in an array and it is case sensitive.

// .includes()

const friends = ['balam', 'salam', 'kalam', 'ralam', 'jagaila'];
console.log(friends.includes('salam'));

if(friends.includes('jagailaa')){
    console.log('abaro jagilo se');
}
else{
    console.log('se jagite parilo na');
}