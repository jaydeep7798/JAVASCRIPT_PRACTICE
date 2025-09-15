//Prototype--> 
//In JavaScript, every function (except arrow functions) automatically gets a special property called prototype.
//This prototype is an object.
//When you use that function as a constructor (with new), all instances created will have access to the methods and properties defined.
// inside that function’s prototype.

function Person(name){
    this.name = name;
}

// Add a method to the Person Prototype
Person.prototype.sayHello = function(){
    console.log("Hello, I am " + this.name);
}

const p1 = new Person("Jay");
const p2 = new Person("Deep");

p1.sayHello(); //  "Hello, I am Jay"
p2.sayHello(); //  "Hello, I am Deep"

//Here sayHello is not stored inside each object. Instead, both p1 and p2 share the method from Person.prototype.
//This saves memory and allows reusability.