async function fetchUser() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/2');
        const user = await response.json();
        console.log(user);
    } catch (error) {
        console.error("Error fetching user:", error);
    }
}

fetchUser();


//============================================================================================================

function delay(ms){
    return new Promise(resolve =>setTimeout(resolve ,ms))
}

async function displayMessage(){
    await delay(5000);
    console.log("delay of the five second...")
}

displayMessage(); 

//=================================================================================================


