let numbers=[9,8,6,7,4,2,5,1];
numbers.sort();
console.log(numbers);

//================================

const num = [40, 100, 1, 5, 25];
num.sort();
console.log(num);

//The reason the second example with num.sort() does not sort the numbers correctly is that the sort() method, 
//by default, converts the elements to strings and then sorts them in lexicographical (alphabetical) order

//-------------------------------------------------------------------------------------------------------

num.sort((a,b)=>(a-b));
console.log(num);

num.sort((a,b)=>(b-a));
console.log(num);

