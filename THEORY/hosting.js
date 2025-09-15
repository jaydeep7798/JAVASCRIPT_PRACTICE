//Hoisting -> Hosting in a Javascript behaviour of moving declarations (not assignments) to the top of their scope .
// var and function are hoisted.
console.log(a);
var a=10;
// Assignments /initilizations are not hoisted.[
    var b;           // ✅ declaration is hoisted
    console.log(b);  // undefined (since no value yet)
    b = 10;          // ❌ initialization stays in place
    //So the assignment (10) is not hoisted.
//]
//let and const are also hoisted, but they remain in the Temporal Dead Zone (TDZ) until initialized.

//console.log(c);
// here c is also the hosted but they are in the temporal dead zone so that we are facing the ReferemenceError
//ReferenceError: Cannot access 'c' before initialization
let c = 30;

sayHello(); // Works, prints: Hello

function sayHello() {
  console.log("Hello");
}

sayHello(); // ✅ Works, prints: Hello

work();// it will not work it through the error that work() is not a function because we are  using var there so during the hosting it is undefined so that 
// undefined can not be trying to call undefined as a function.
var work = function sayHello() {
  console.log("Hello");
}

work();// it will work

