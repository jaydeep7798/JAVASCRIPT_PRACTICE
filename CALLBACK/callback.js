var numbers = [1,2,3,4,5,6];

function double(number){
    return number *2;
}

function square(number){
    return number * number;
}

function processNumber(numbers ,callback){
    const result =[];
    for(var a=0; a < numbers.length; a++){
    result.push(callback(numbers[a]));
    }
    console.log(result);
}

processNumber(numbers , double);
processNumber(numbers , square);

//============================================================================================

//create an array which contain the userid and pass
//create a method which handle the response 
//create method which take an argumnet as a function (callback)

const users = [
    {username :"user1",password:"123"},
    {username :"user2",password:"124"}
]


function login(username ,password ,callback){
    const user = users.find((u=>(u.username == username && u.password == password)))
    callback(user);
}

function handleResponse(user){
    if(user){
        console.log("Welcome to the  "+user.username)
    }else{
        console.log("Something Went Wrong...");
    }
}
login("user1" ,"123" ,handleResponse);
login("user1" ,"125" ,handleResponse);

//==========================================================================================


