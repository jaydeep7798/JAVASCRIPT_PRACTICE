// here of operator is used to the convert the value into the observable

import {interval , from, of, map } from 'rxjs';


//of operator
// const $val = of(1,2,3,4,5);

// const values =$val.subscribe((value=>{
//     console.log(value);
// }))


//------------------------------------------------------------------------------

//from operator
const obserArr = from([1,2,3,4,6,6]);

// const valFrom =obserArr.subscribe((value=>{
//     console.log(value);
// }))

//-----------------------------------------------------------------------------

//interval operator
const numbers$ = interval(1000); // Emits values every 1 second

// numbers$.subscribe(value => console.log(value));

//------------------------------------------------------------------------------


