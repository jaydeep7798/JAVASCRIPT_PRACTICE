// const isEqual = (a,b) => a === 100 || b ===100 || (a+b) === 100;
// console.log(isEqual(0,100));
// console.log(isEqual(0,200));
// console.log(isEqual(1000,0));
// console.log(isEqual(0,100));

//===========================================================

// function isEqual(a,b){
//     return a ===100 || b === 100 || (a + b) === 100;

// }

// console.log(isEqual(0,100));
// console.log(isEqual(0,200));
// console.log(isEqual(1000,0));
// console.log(isEqual(0,100));

//==============================================

// const isEqual = (a,b) => (a === 100 || b === 100 || (a + b) === 100) ? true:false;

// console.log(isEqual(0,100));
// console.log(isEqual(0,200));
// console.log(isEqual(1000,0));
// console.log(isEqual(0,100));

//============================================================

// const isEqual =(a,b) =>[a,b,a+b].includes(100);
// console.log(isEqual(0, 100));  // true
// console.log(isEqual(0, 200));  // false
// console.log(isEqual(1000, 0)); // false
// console.log(isEqual(0, 100));

//write a function which give us a file extension name

const getFileExtension =(str) =>str.slice(str.lastIndexOf('.'));

console.log(getFileExtension('index.html'));
console.log(getFileExtension('java.java'));
console.log(getFileExtension('csharp.cs'));

//
