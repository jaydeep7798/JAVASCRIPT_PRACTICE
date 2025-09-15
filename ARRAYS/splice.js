let numbers =[1,2,3,4,5,6,7,8,9];
numbers.splice(1,2,10); // it will add at the start of an array
//numbers.splice(numbers.length,0,10); //it will add at the last position of an array
console.log(numbers);

//===================================================================================================

let color =["red" ,"pink" ,"orange"];
color.splice(color.length,0,"RAj");   
// first argument will decide from which index it should  be deleted and second one will decide how many to delete
console.log(color);

//===================================================================================================

// we can also replace the element from an array 
color.splice(0,1,"blue");
console.log(color);

//===================================================================================================

//what if we pass only one argument in the splice method

color.splice(1);
console.log(color);

//if we pass negative argument as the first argument 

let number = [1,2,3,4,5,6];
number.splice(-1,0,7); 
console.log(number);

//===================================================================
let array1 = [1, 2, 3];
let array2 = [4, 5, 6];
array1.splice(array1.length ,0, ...array2);
console.log(array1);


