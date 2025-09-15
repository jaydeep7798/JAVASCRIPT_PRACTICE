// function print(){
//     console.log("Its working...");
// }
// print();

//-----------------------------------------------------------------------------


// const printThis = function(){
//     console.log("printThis");
// }
// printThis();

//----------------------------------------------------------------------------
const obj ={
greet: function(){
  console.log("Its also working")
  }
}
//obj.greet();

//----------------------------------------------------------------------------
const greet=()=>{
    console.log("The Arrow function is working");
}
//greet();

//-----------------------------------------------------------------------------

function print(){
    console.log(this);//it will print the function
}
var a = new print();  //constructor invocation pattern
console.log(a);

//--------------------------------------------------------------------------------

function print(){
    console.log(this);  // it will print the global object
}    
print();   //function invocation pattern

//------------------------------------------------------------------------------

// const person = {
//     name: 'Alice',
//     greet: function() {
//       console.log('Hello, ' + this.name);
//     }
//   };
  
//person.greet(); // method invocation pattern
  
//-----------------------------------------------------------------------------

// const arrowFunction = () => {
//     console.log(this);
//  }
 
 //arrowFunction();  // output ==  {}

 //When you call a regular function in Node.js, outside of any specific object or context, this in the global scope will refer to the global object, but not the global object you might expect. 
 //Instead, it refers to an empty object ({}). This is because of the way strict mode works in Node.js.

 //------------------------------------------------------------------------------------------

 
 
 