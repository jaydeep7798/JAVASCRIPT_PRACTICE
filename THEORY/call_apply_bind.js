const Person1 = {
    firstname:"jaydeep",
    lastname:"rajput",
    fullname: function(city , country){
        console.log("hello My name is "+ this.firstname + " from " + city +" "+ country);
    }
}

Person1.fullname.call(Person1 ,"Pune" ,"India");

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


