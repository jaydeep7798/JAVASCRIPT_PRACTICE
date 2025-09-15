const Person1 = {
    firstname:"jaydeep",
    lastname:"rajput",
    fullname: function(city , country){
        console.log("hello My name is "+ this.firstname + " from " + city +" "+ country);
    }
}

Person1.fullname.call(Person1 ,"Pune" ,"India");
//call → calls a function with a given this and arguments one by one.

//------------------------------------------------------------------------------------------

const Person2 = {
    firstname:"jaydeep",
    lastname:"rajput",
    fullname: function(city , country){
        console.log("hello My name is "+ this.firstname + " from " + city +" "+ country);
    }
}

const bindFunction = Person2.fullname.bind(Person2 ,"Pune" ,"India");
bindFunction();
//returns a new function with a given this and optional arguments, without calling it immediately.

//------------------------------------------------------------------------------------------

const Person = {
    firstname:"jaydeep",
    lastname:"rajput",
    fullname: function(city , country){
        console.log("hello My name is "+ this.firstname + " from " + city +" "+ country);
    }
}
let details =["Pune" ,"India"];

Person.fullname.apply(Person ,details);
//calls a function with a given this and arguments as an array.


