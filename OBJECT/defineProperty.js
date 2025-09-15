//Object.defineProperty(obj, prop, descriptor)

const object = {}
Object.defineProperty(object ,'name' ,{
    value:'jaydeep',
    writable : true,
    configurable : true ,
    enumerable :true  
})

console.log(object.name);

//============================================================================================

//Non-Writable Property
const animal ={};

Object.defineProperty(animal , "typeofanimal",{
   value :'Dog',
   writable :false,
   enumerable:false
})

animal.typeofanimal ='cat';
console.log(animal.typeofanimal);
for(let key in animal){
    console.log(key);
    }

//===========================================================================================

//Getter and Setter

const rectangle ={
    width :50,
    height:100
};

Object.defineProperty(rectangle ,'area',{
    get(){
        return this.width * this.height;
    },
    set(value){
     this.width =Math.sqrt(value);
     this.height =Math.sqrt(value);
    },
    configurable:true,
    enumerable:true
})
console.log(rectangle.area);
rectangle.area =20;
console.log(rectangle.area);

//====================================================================================

const person ={}

Object.defineProperty(person ,'Age', {
    value:31,
    writable:true,
    configurable:true
})
console.log(person.Age);

Object.defineProperty(person ,'Age', {
    writable:false
})
person.Age =33
console.log(person.Age);

//====================================================================================