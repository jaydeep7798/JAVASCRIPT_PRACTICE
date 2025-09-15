
import {interval , from, of, map } from 'rxjs';

const val$ =of(1,2,3,4,5,6,7);
const values =val$.pipe(
    map(num =>num*10)
).subscribe((value)=>{
    console.log(value)
})