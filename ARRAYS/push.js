//Using the spread Operator

const array = [1,2,3,4,5];
const newarray =new Array();
newarray.push(...array);
//To push one array into another array in JavaScript,
//you can use the push method in combination with the spread operator (...)
//This allows you to add all the elements of one array to the end of another array. 
console.log(newarray);

//===========================================================================================

//Using the Loop
let numbers =[];
for(let i =0;i<10;i++){
    numbers.push(i);
}
let evenNumber = numbers.filter((num) =>num %2 ==0);
console.log(evenNumber);

//===========================================================================================

let arrayForObject =[];

const object = {
    "name": "jaydeep",
    "surname":"Sisodiya"
}
arrayForObject.push(object);
console.log(arrayForObject);

//The return type of the push method in JavaScript is a number. 
//Specifically, it returns the new length of the array after the specified elements have been added.

//========================================================================================================



