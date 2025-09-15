function replacedVowel(name){
    let result = ""; 
    for(let i =0;i<name.length;i++){

        if(name[i] =='a' || name[i] =='e'|| name[i] =='i'|| name[i] =='o'|| name[i] =='u'){
            result+='_';
        }else{
            result += name[i];
        }

    }
    console.log(result);

}

replacedVowel("jaydeep");