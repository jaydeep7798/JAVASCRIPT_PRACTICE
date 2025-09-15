// function palindrome(name){
//     let result = "";
//     for(let i =name.length-1;i>=0;i--){
//         result += name[i];
//     }
//     if(name == result){
//         console.log("Its palidrome");
//     }else{
//         console.log("Its not a  palidrome");
//     }
// }
// palindrome("nayana");


function intPalindrome(num){
    let rem = 0;
    let t = num;
    while(num>0){
        rem = (rem * 10) +(num%10);
        num=num/10;
    }
    if(t == rem){
        console.log("Its a palindrome");
    }else{
        console.log("Its a not a palindrome");
    }
}

intPalindrome(121);