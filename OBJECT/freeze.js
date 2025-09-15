const obj ={
    name :"Jaydeep"
}
console.log(obj.name);
//----------------------------
Object.freeze(obj);
obj.name ="Janhavi";
console.log(obj.name);
// here we are not able to replaced the name property 

obj.age = 28;
console.log(obj.age);
//Here we are also not able to do add the property 
