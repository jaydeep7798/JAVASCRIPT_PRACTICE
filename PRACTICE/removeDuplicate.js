function removeDuplicate(arr){
    let uniqueArr =[];
    for(let i =0;i<arr.length;i++){
        for(let j =i+1;j<arr.length;j++){
            if(arr[i] != arr[j]){
                uniqueArr+=arr[i] +" ";
            }
        }
    }
    console.log(uniqueArr);

}
let arr =['apple', 'banana','apple'];
removeDuplicate(arr);
