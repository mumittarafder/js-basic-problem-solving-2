// styling using js

const sections = document.querySelectorAll('section');
for(const section of sections){
    section.style.border = '2px solid red';
    section.style.marginBottom = '5px';
    section.style.borderRadius = '10px';
    section.style.backgroundColor = 'lightblue';
}

const mainContainer = document.getElementById('container');
mainContainer.classList.add('new-node-class');
mainContainer.classList.remove('few-class');




mainContainer.style.backgroundColor = 'lightblue ';


// for...of does not work on a single element like gelElementById it works where you get a list of element like nodeList

// for(const c of mainContainer){
//     c.style.backgroundColor = 'lightblue ';
//     c.style.border = '2px solid blue';
// }


// create elements using js

const places = document.querySelector('#places-container ul')

const li = document.createElement('li');
li.innerText = 'this is a new li element created by js';
places.append(li);

// check parent of a section or element

places.parentNode.parentNode.parentNode.parentNode.parentNode

