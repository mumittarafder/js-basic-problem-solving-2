// where to add
const placeList = document.getElementById('places-list');

// what to add

const newLi = document.createElement('li')
newLi.innerText = 'new li';

// Add the element
placeList.append(newLi);


// Create HTML section using JS

const secondContainer = document.getElementById('main-container');

const section = document.createElement('section');
const h1 = document.createElement('h1');
h1.innerText = 'Clothing brand';
section.append(h1);

const ul = document.createElement('ul');

const li4 = document.createElement('li');
li4.innerText = 'shirt';
ul.append(li4);
const li5 = document.createElement('li');
li5.innerText = 'pant';
ul.append(li5);
const li6 = document.createElement('li');
li6.innerText = 'shoes';
ul.append(li6);

section.append(ul);

secondContainer.append(section);


// set inner HTML directly

const sectionDress = document.createElement('section');
sectionDress.innerHTML = `
    
    <h1> Book shop </h1>

    <ul>
        <li> Islamic books</li>
        <li> Psychology books</li>
        <li> Philosophy books</li>
        <li> Finnish books</li>
        <li> Geology books</li>
    </ul>

`
secondContainer.append(sectionDress);