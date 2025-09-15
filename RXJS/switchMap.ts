// Let's say we have a search bar that fetches user data as the user types. 
// We want to cancel the previous request if the user types again before the previous response arrives.

// User types: "J"  -> API call for "J"
// User types: "Jo" -> API call for "Jo" (Cancels "J")
// User types: "Jon" -> API call for "Jon" (Cancels "Jo")

import { fromEvent } from 'rxjs';
import { debounceTime, map, switchMap } from 'rxjs/operators';

const input = document.getElementById('searchInput');

if(input){

    const search$ = fromEvent(input, 'input').pipe(
        debounceTime(300), // Wait 300ms after user stops typing
        map(event => (event.target as HTMLInputElement).value),
        switchMap(query => fetch(`https://jsonplaceholder.typicode.com/users?name_like=${query}`).then(res => res.json()))
      );

      search$.subscribe(result => console.log('Search Results:', result));     

}



