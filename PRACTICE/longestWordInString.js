// function longestWordInString(name){
//   let arrString = name.split(' ');
//   let longest ="";
//   for(arr of arrString){
//     if(arr.length >longest.length){
//         longest =arr;
//     }
//   }
//   console.log(longest);
// }

longestWordInString("jaydeep shivnath rajput");

function longestWordInString(name){
  let arrString = name.split(' ');
  let longest = "";
  for(arr of arrString){
    if(arr.length >longest.length){
      longest =arr;
    }
  }
  console.log(longest)
}