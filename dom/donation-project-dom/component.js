function getInputValue(id){
    const inputValue = document.getElementById(id).value;
    const inputNum = parseFloat(inputValue);
    return inputNum;
}

function getInputText(id){
    const textValue = document.getElementById(id).innerText;
    const textNumber = parseFloat(textValue);
    return textNumber;
}

function showButtonById(id){
    document.getElementById('button-donation').classList.remove('active');
    document.getElementById('button-history').classList.remove('active');
    
    // show button by id
    document.getElementById(id).classList.add('active');


}
function showSectionById(id){
    document.getElementById('card').classList.add('hidden');
    document.getElementById('history-section').classList.add('hidden');
    
    // show section by id
    document.getElementById(id).classList.remove('hidden');


}