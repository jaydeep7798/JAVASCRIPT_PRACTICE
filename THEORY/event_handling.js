let debaumveTimeOut;
document.getElementById("btnId").addEventListener('click',() =>{
    clearTimeout(debaumveTimeOut);
    debaumveTimeOut.setTimeout(() => {
        alert("Button clicked..")
    }, 300);
    
})