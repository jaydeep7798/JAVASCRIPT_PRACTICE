//  Code for the text change detection

function changeTextContain(){
   const title = document.getElementById('title');
   title.textContent = 'The DOM has been updated!';
   console.log(title);
}

function addElement(){
    const container = document.getElementById('container');
    const newElememt = document.createElement('div');
    newElememt.textContent = "Newly created element";
    container.appendChild(newElememt);

}

//=============================================================================================================

//Code for the increment and decrement ops
let count =0;
function updateConterValue(){
     document.getElementById('counterValue').textContent =count;

}

function incrementCounterValue(){
    count++;
    updateConterValue();
}

function decrementCounterValue(){
    count--;
    updateConterValue();
}

function resetCounterValue(){
    count = 0;
    updateConterValue();
}


//=================================================================================================================

//Code for the Getvalue by the class Name

document.getElementById('GetAllFruits').addEventListener('click',function(){
    let fruits='';
    const fruit = document.getElementsByClassName('fruit');
    for(var a = 0; a<fruit.length; a++){
        fruits+=fruit[a].textContent +' ';
    }
    document.getElementById('container').textContent =fruits;
})

//================================================================================================================
const textToChange = document.getElementById('textToChange');
document.getElementById('changeInnerHTML').addEventListener('click',function(){
    textToChange.innerHTML = '<p>This is Updated HTML</p>'
})

document.getElementById('changeInnerText').addEventListener('click',function(){
    textToChange.innerText = 'This is Updated Text'
})


//===================================================================================================================


document.getElementById('chaangeTextButton').addEventListener('click', changeTextContain);
document.getElementById('addElementButton').addEventListener('click', addElement);
document.getElementById('increment').addEventListener('click', incrementCounterValue);
document.getElementById('decrement').addEventListener('click', decrementCounterValue);
document.getElementById('reset').addEventListener('click', resetCounterValue);



