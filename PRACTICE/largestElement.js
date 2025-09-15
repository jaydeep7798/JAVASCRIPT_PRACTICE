function largestElement(arr){
    let max = arr[0];
    for(let i =0;i<arr.length-1;i++){
        if(max <arr[i]){
            max= arr[i];
        }
    }
   // console.log(max);
}

largestElement([1,2,3,88,55]);

function secondLargestElement(arr){

    let uniqueArr =[...new Set(arr)];
    uniqueArr.sort((a,b)=>(b-a));
    const secondLargestNumber =uniqueArr[1];
    console.log(secondLargestNumber);

}
secondLargestElement([1,2,3,3,88,55]);

function replacedVowel(name){
    let result = '';
    for(let i =0;i<name.length;i++){
        if(name[i] =='a' ||name[i] =='e'||name[i] =='i'||name[i] =='o'||name[i] =='u'){
            result +='_';
        }else{
            result +=name[i];
        }
    }
   console.log(result);

}
replacedVowel("jaydeep");