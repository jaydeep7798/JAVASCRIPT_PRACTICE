function duplicateElement(arr){
    for(let i =0;i<arr.length-1;i++){
        for(let j =i+1;j<arr.length;j++){
            if(arr[i] === arr[j]){
                console.log(arr[i]);
            }
        }
    }
}
let arr =[1,2,3,3,4,4,5,6,7,8,9,9];

duplicateElement(arr);
//---------------------------------------------------------------------------------------
function uniqueElement(arr){
    
    let unique =[];
    for(let i =0;i<arr.length;i++){
        let flag =false;
        for(let j =i+1;j<arr.length;j++){
            if(arr[i] == arr[j]){
                flag = true;
                break;
            }
        }
        if(!flag){
            unique.push(arr[i]);
        }
    }
    console.log(unique);
}
let arr2 =[1,2,3,3,4,4,5,6,7,8,9];
uniqueElement(arr2);
