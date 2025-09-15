// const array = [1,2,3,4,5];
// array.pop();
// console.log(array);

// //======================================

// let fruits = [
//     { name: 'apple', color: 'red' },
//     { name: 'banana', color: 'yellow' },
//     { name: 'grape', color: 'purple' }
// ];

// let lastFruit = fruits.pop();

// console.log(lastFruit); // it will return the pop element
// console.log(fruits);    

// //=====================================================================

// let emptyArray =[];
// let popedArray =emptyArray.pop();
// console.log(popedArray); // it will return undefined
// console.log(emptyArray); // it will return empty array


let arrays =[1,2,3,4,5,6];
arrays.push(10);
//console.log(arrays);
//arrays.unshift(22); // add at the first 
arrays.slice(1,3);
//console.log(arrays.slice(1,3));
// console.log(arrays);
arrays.splice(2,2,33);
//console.log(arrays);

arrays.sort((a,b)=>(b-a));
console.log(arrays);
arrays.find(num=>num==2);
// console.log(arrays.find(num=>num == 2));
let ar =arrays.filter(num=>num%2===0);
// console.log(ar);
let map = arrays.map(num=>num +2);
// console.log(map);
arrays.forEach((num)=>{
    if(num>0){
        if(num % 2 == 0){
            // console.log(num);
        }
    }
})
