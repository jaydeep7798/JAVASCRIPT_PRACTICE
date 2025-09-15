const result =document.getElementById("formResult");
const form = document.getElementById('myForm');


form.addEventListener('submit',function(event){
    event.preventDefault();

    const name = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const contact = document.getElementById('contact').value;
    const city = document.getElementById('city').value;

    if (name === "" || email === "" || contact === "" || city ==="") {
        result.textContent = "Please fill in all the fields!";
        result.style.color = "red";
        return;
    }

    result.textContent = `Thank you, ${name}! Your message has been received.`;
    result.style.color = "green";

    result.innerHTML = `
    <h3>Submitted Information:</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Message:</strong> ${city}</p>
  `;
})