const button = document.getElementById("check-btn");
const input = document.getElementById("text-input");
const result = document.getElementById("result");

button.addEventListener("click",check);

function validate(){
    if(input.value==""){
        alert("Please input a value");
        return false;
    }
    return true;
}

function check(){
    if(validate()){
        const tester = /[0-9a-z]*/gi;
        const x = input.value.match(tester);
        let y = ""
        for(let i in x){
            y+=x[i];
        }
        y = y.toLowerCase();
        for(let i = 0;i<y.length/2;i++){
            if(y[i]!=y[y.length-i-1]){
                result.innerHTML = "<strong>"+input.value+"</strong> is not a palindrome"
                result.style.display = "block"
                return;
            }
        }
        result.innerHTML = "<strong>"+input.value+"</strong> is a palindrome"
        result.style.display = "block"
    }
}