const numbers =[1,2,3,4,5,6];
// const sum = numbers.reduce((acc ,curr)=>acc +curr ,0);
// console.log(sum);
const sum = numbers.reduce((acc , curr) =>acc+ curr,0);
console.log(sum);

const max = numbers.reduce((acc, curr) => {
    return curr > acc ? curr : acc;
  });
console.log(max);

const min = numbers.reduce((acc,curr)=>{
    return  curr < acc ? curr: acc;
});
console.log(min);