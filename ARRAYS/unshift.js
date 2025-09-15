let numbers =[4,5,6];
numbers.unshift(1,2,3);
console.log(numbers);

//=====================================
function addToFront(array ,element){
    array.unshift(element);
    return array;
}

let color = ["red" ,"orange"];
console.log(addToFront(color ,"pink"));
