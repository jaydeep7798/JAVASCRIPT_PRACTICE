function checkPrimeNumber(no){
    let count =0;
    for(let i =2;i<no;i++){
        if(no % i  == 0){
            count++;
        }
    }
    if(count == 0){
        console.log("Its a Prime a Number");
    }else{
        console.log("Its Not a Prime Number")
    }
}
checkPrimeNumber(11);