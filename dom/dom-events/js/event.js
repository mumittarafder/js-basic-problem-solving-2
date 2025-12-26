// option 0
//  directly set on the html element.

//  <button onclick="console.log('I am clicked')">Click me!</button>


// Option 1 [we will use this]

// <button onclick="makeBlue()"> blue </button>

function makeblue(){
    document.body.style.backgroundColor = 'lightblue';
}


// Option 2

const makeGreenButton = document.getElementById('fnc-button');

        makeGreenButton.onclick = makeGreen;

        // makeGreenButton.onclick = makeGreen(); \\ dont call it bcs then it'll execute the code automatically and the page will be always green.

        function makeGreen (){
            document.body.style.backgroundColor = 'lightgreen';
        }


// Option 3 [we will use this sometimes]

const purpleBtn = document.getElementById('make-purple');
purpleBtn.onclick = function makePurple(){
 document.body.style.backgroundColor = 'purple';
}


// Option 4

const pinkButton = document.getElementById('make-pink');
pinkButton.addEventListener('click', makePink);

function makePink(){
    document.body.style.backgroundColor = 'deeppink';
}

// option 5

const buttonOrrange = document.getElementById('orange-button');
       buttonOrrange.addEventListener('click', function makeOrrange(){
        document.body.style.backgroundColor = 'orange';
       });


// option 6 and final [ will use this quite a lot ]

document.getElementById('make-goldenrod').addEventListener('click', function(){
    document.body.style.backgroundColor = 'goldenrod';
   })
