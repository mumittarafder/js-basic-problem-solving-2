document.getElementById('addmoney').addEventListener('click', function(){
    showSectionById('btn-added-money');
});
document.getElementById('cashout').addEventListener('click', function(){
    showSectionById('btn-show-cash-out');
    
});
document.getElementById('btn-transaction').addEventListener('click', function(){
    showSectionById('transaction-history');
    // console.log('tansctn clicked');
   
});