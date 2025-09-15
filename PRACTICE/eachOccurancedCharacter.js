function eachOccurancedCharacter(name){
    let map = new Map;
    for(let i =0;i<name.length-1;i++){
        if(!map.has(name[i])){
            map.set(name[i],1);
        }else{
            let value =map.get(name[i]);
            map.set(name[i],value +1);
        }
    }
    console.log(map);
}
eachOccurancedCharacter("jaydeep");
