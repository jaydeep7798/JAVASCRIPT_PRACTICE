const Bird = {
    fly(){
      console.log("Birds can fly");
   }
}
const parrot = Object.create(Bird);
parrot.speak =function(){
    console.log("parrot can speak too...")
}

//parrot.fly();
parrot.speak();
Bird.fly();
//Bird.speak();



//======================================================================

const person = {
    greet: function() {
        console.log(`Hello, my name is ${this.name}.`);
    }
};

const actualPerson = Object.create(person ,{
    name: { value: 'Jaydeep', enumerable: true }
})

actualPerson.greet();

//=========================================================================

const people = {
    func : function(){
        console.log("Its Working");
    }
}

const clonePeople = Object.create(people);
clonePeople.func();