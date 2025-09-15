function fun(){
    if(true){
        var x= 10;
    }
    console.log(x);
}
fun();

// function fun1(){
//     if(true){
//         let x= 10;
//     }
//     console.log(x);// will get an error x is not defined
// }
// fun1();

function fun(){
    if(true){
        const x = 10;// const has  block scoped like the  let
        console.log(x++);//TypeError: Assignment to constant variable.
    }
}
fun();