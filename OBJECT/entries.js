const city ={
    Mumbai :" MH" ,
    Gandhinagar : "GJ",
    Jaipur : "Rj",
    Bhopal :"MP"
}

const newObj = Object.entries(city);
console.log(newObj);
//Basically , the Object.entries will give you from the key value to array of array.

console.log("===========================================================")
//=======================================================================

const city1 = {
    Mumbai :" MH" ,
    Gandhinagar : "GJ",
    Jaipur : "Rj",
    Bhopal :"MP",
    id: 101,
    name: 'Alice',
    department: 'Engineering',
    yearsOfExperience: 5
}

for(const [Key, value] of (Object.entries(city))){
    console.log(`${Key} : ${value}`);
}

console.log("===========================================================")
const filtereValue =Object.entries(city1).filter(([key ,value])=> typeof value == 'string');
console.log(filtereValue);

//=======================================================================

console.log("===========================================================")

const newMap = new Map(Object.entries(city1));
console.log(newMap);

console.log("===========================================================")
const fromEntries =Object.fromEntries(filtereValue);
console.log(fromEntries);

//fromEntries will be the reverse the entries

console.log("===========================================================")



