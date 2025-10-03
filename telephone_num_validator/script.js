const checkBtn = document.getElementById("check-btn");
const clear = document.getElementById("clear-btn");
const userInput = document.getElementById("user-input");
const resultsDiv = document.getElementById("results-div");

checkBtn.onclick = check;
clear.onclick = clean;

function check(){
    const num = userInput.value;
    if(num==""){
        alert("Please provide a phone number");
        return;
    }
    const regex = /^1?\s?(([0-9]{3})|(\([0-9]{3}\)))\s?-?[0-9]{3}\s?-?[0-9]{4}$/gi;
    if(regex.test(num)){
        resultsDiv.innerText = "Valid US number: "+userInput.value;
    }
    else{
        resultsDiv.innerText = "Invalid US number: "+userInput.value;
    }
}

function clean(){
    resultsDiv.innerText = "";
}