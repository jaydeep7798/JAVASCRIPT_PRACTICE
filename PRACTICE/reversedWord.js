function reversedWord(name){
  let reversedWord =name.split(" ");
  let reversed ="";
  for(let i =reversedWord.length-1;i>=0;i--){
     reversed +=reversedWord[i] +" ";
  }
  console.log(reversed);

}

reversedWord("jaydeep shivnath rajput");