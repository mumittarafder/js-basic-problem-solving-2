// Noakhali flood donation function 

document.getElementById('btn-nDonation')
    .addEventListener('click', function(event){
    event.preventDefault;

    if(getInputValue('nDonation') > 0 && getInputText('main-balance') >= getInputValue('nDonation')){
    
    
    const newAmount = getInputText('nAmount') + getInputValue('nDonation');
    const mainBalance = getInputText('main-balance') - getInputValue('nDonation');
    const addedMoney = getInputValue('nDonation');
    
    document.getElementById('nAmount').innerText = newAmount;
    document.getElementById('main-balance').innerText = mainBalance;
    document.getElementById('nDonation').value = '';
    
    
    const p = document.createElement('p');
    p.innerText = `${addedMoney} taka is Donated for famine-2024 at Feni, Bangladesh \n \n ${new Date(addedMoney)}`;
    document.getElementById('history-section').appendChild(p);
    

    }
    else if(getInputText('main-balance') < getInputValue('nDonation')){
        alert('insufficient balance');
    }
    else{
        alert('invalid input');
    }
    
    

});


// Feni flood donation function

document.getElementById('btn-fDonation')
    .addEventListener('click', function(event){
    event.preventDefault;
   
    if(getInputValue('fDonation') > 0 && getInputText('main-balance') >= getInputValue('fDonation')){
    const newFamount = getInputText('fAmount') + getInputValue('fDonation');
    const newFbalance = getInputText('main-balance') - getInputValue('fDonation');
    const faddeMoney = getInputValue('fDonation');
    
    document.getElementById('fAmount').innerText = newFamount;
    document.getElementById('main-balance').innerText = newFbalance;

    document.getElementById('fDonation').value = '';

    const p = document.createElement('p');
    // const date = new Date().getTimezoneOffset();
    p.innerText = ` ${faddeMoney} taka Taka is Donated for Flood Relief in Feni,Bangladesh \n \n ${new Date(faddeMoney)}`;
    document.getElementById('history-section').appendChild(p);
    

    // const p = document.createElement('p');
    

    }
    else if(getInputText('main-balance') < getInputValue('fDonation')){
        alert('insufficient balance');
    }
    else{
        alert('invalid input');
    }
    
    
});


// Quota movement injured donation function

document.getElementById('btn-qDonation')
    .addEventListener('click', function(event){
    event.preventDefault;
    
    if(getInputValue('qDonation') > 0 && getInputText('main-balance') >= getInputValue('qDonation')){
    const newAmount = getInputText('qAmount') + getInputValue('qDonation');
    const newQamount = getInputText('main-balance') - getInputValue('qDonation');
    const qaddedMoney = getInputValue('qDonation');

    document.getElementById('qAmount').innerText = newAmount;
    document.getElementById('main-balance').innerText = newQamount;
    document.getElementById('qDonation').value = '';

    const p = document.createElement('p');
    p.innerText = ` ${qaddedMoney} taka Taka is Donated for Aid for Injured in the Quota Movement, Bangladesh \n \n ${new Date(qaddedMoney)} `;
    document.getElementById('history-section').appendChild(p);

    }
    else if(getInputText('main-balance') < getInputValue('qDonation')){
        alert('insufficient balance');
    }
    else{
        alert('invalid input');
    }
    

});

// for toggle button design/color

document.getElementById('button-donation').addEventListener('click', function(){
    showButtonById('button-donation');
});
document.getElementById('button-history').addEventListener('click', function(){
    showButtonById('button-history');
});


//  For Donation and history section

document.getElementById('button-history').addEventListener('click', function(){
    // document.getElementById('card').classList.add('hidden');
    // document.getElementById('history-section').classList.remove('hidden');

    showSectionById('history-section');
})
document.getElementById('button-donation').addEventListener('click', function(){
    // document.getElementById('card').classList.remove('hidden');
    // document.getElementById('history-section').classList.add('hidden');

    showSectionById('card');
});



document.getElementById('btn-blog').addEventListener('click', function(){
    window.location.href = 'blog.html';
});
document.getElementById('btn-home').addEventListener('click', function(){
    window.location.href = 'index.html';
});



