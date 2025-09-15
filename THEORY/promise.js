let fetchData = new Promise((resolve,reject)=>{
    console.log("Started....");

    setTimeout(()=>{
        let value = true;
        if(value){
            resolve("Data fetched successfully!");
        }else{
            reject("Rejected");
        }
    },200);
});

fetchData.then((message)=>{
   console.log(message);
}).catch((error)=>{
    console.log(message);
})













function reversedName(){
    
}