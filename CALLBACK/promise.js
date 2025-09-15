// A function that returns a promise
function fetchData(){
    return new Promise((resolve ,reject)=>{
        setTimeout(()=>{
            const value = false;
            if(value){
                resolve("Data Fetched SuccessFully...!!");
            }else{
                reject("Something went wrong...");
            }
        },2000)
    })
}

fetchData().then(
    result =>{
        console.log(result)
    })
    .catch(error =>{
        console.log(error);
    })


//=====================================================================================================


function performanceCal() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let arrayOfNumber = [1, 2, 3, 4, 5, 6];
            let b = 33;
            let booleanValue = false;
            for (var a = 0; a < arrayOfNumber.length; a++) {
                if (a > b) { //(2>33)
                    booleanValue = true;
                    //if(booleanValue)
                    resolve("Performing calculation Perfectly...!!!!");
                }
                else {
                    reject("Facing Some Technical issue...");
                }
            }
        }, 2000)
    })
}

performanceCal()
    .then((result) => {
        console.log(result)
    }).catch((error) => {
        console.log(error)
    })

//========================================================================================================




