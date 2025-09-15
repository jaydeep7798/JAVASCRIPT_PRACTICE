// // Copies properties from a source object to a target object

// const original ={a:1,b:2};
// const clone = Object.assign({},original);
// console.log(original);
// console.log(clone);
// console.log(original == clone); // here it will print false because it create the shallow copy not the deep copy (REF. will be copy).


// //====================================================================================================

// const object1 = { a:1 , b:2 };
// const object2 = { b:3 , c:4 };
// const object3 = Object.assign({} ,object1 ,object2);
// console.log(object3);
// //Note - the Property of the b is overide here , object2  property of the b will be print in the console.

// //=====================================================================================================

// // const val1 = { name: "jaydeep", surname:"Sisodiya" };
// // const val2 = { gender :"male" , surname:"Girase" };
// // const val3 = Object.assign(val2 ,val1);
// // console.log(val3);

// const Object1 = {a:10,b:20};
// const object5 = {b:30,c:40};
// const obj =Object.assign({},object1,object5);
// console.log(obj);



// //======================================================================================================


















const obj = {
    name : "jaydeep",
    age: 28,
    fun : function(){
        console.log("Its Working......");
    }
}
obj.fun();

console.log(this);

// const obj1 = {
//     name : "jaydeep",
//     age: 28,
  
// }


// const obj2 = {
//     name : "jaydeep rajput",
//     age: 27,
// }

// const obj3 = Object.assign(obj2,obj1);
// console.log(obj3);


// const obj1 = {
//     name : "jaydeep",
//     age: 28,
  
// }
// const obj3 = Object.create(obj1 ,{
//     jump:{
//         value:100
//     }
// });
// console.log(obj3.name);
// console.log(obj3.jump);

// console.log(Object.entries(obj1));
// let newArrays =[ [ 'name', 'jaydeep' ], [ 'age', 28 ] ]
// console.log(Object.fromEntries(newArrays));
// Object.freeze(obj1);
// obj1.village ="pathare";
// obj1.age =25;
// console.log(obj1.village);

// const obj4 = {
//     name : "Royal",
//     age: 29
// }

// Object.seal(obj4);
// obj4.age =20;
// obj4.newProp ="abc";
// console.log(obj4.age);


// function reversedString(str){
//     let rvrStr = str.split(' ').reverse().join(' ');
//     console.log(rvrStr);
// };
// let str ="Jaydeep shivnath Rajput";
// reversedString(str);


// function checkPrime(num){
//     var count =0;
//     for(let i =2;i<num;i++){
//         if(num % i== 0){
//             count++;
//         }
//     }
//     if(count == 0){
//         console.log("Its Prime Number");
//     }else{
//         console.log("Its  Not Prime Number");
//     }
// }
// checkPrime(11);








