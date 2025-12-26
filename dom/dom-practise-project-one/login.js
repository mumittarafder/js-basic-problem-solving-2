

document.getElementById('btn-login')
    .addEventListener('click', function(event){
        event.preventDefault();  // prevent the dafault behaviour (reloading browser)
        

    const phoneNumber = document.getElementById('phone-number').value;
    const pinNumber = document.getElementById('pin-number').value;

    console.log(phoneNumber, pinNumber);

    if(phoneNumber === '5' && pinNumber === '12345'){
        console.log("you are logged in");
        window.location.href = 'home.html';
    }
    else{
        alert('incorrect number or pin');
    }
})

