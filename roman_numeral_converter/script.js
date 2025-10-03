const button = document.getElementById("convert-btn");
const input = document.getElementById("number");
const output = document.getElementById("output");

button.addEventListener("click",check);

function validate(){
    output.style.display = "block";
    if(input.value==""){
        output.innerText="Please enter a valid number";
        return false;
    }
    else if(input.value<=0){
        output.innerText="Please enter a number greater than or equal to 1";
        return false;
    }
    else if(input.value>3999){
        output.innerText="Please enter a number less than or equal to 3999";
        return false;
    }
    return true;
}

function check(){
    if(validate()){
        let n = input.value;
        let str = "";
        while(n){
            if(n>=1000){
                n-=1000;
                str+="M";
            }
            else if(n>=900){
                n-=900;
                str+="CM";
            }
            else if(n>=500){
                n-=500;
                str+="D";
            }
            else if(n>=400){
                n-=400;
                str+="CD";
            }
            else if(n>=100){
                n-=100;
                str+="C";
            }
            else if(n>=90){
                n-=90;
                str+="XC";
            }
            else if(n>=50){
                n-=50;
                str+="L";
            }
            else if(n>=40){
                n-=40;
                str+="XL";
            }
            else if(n>=10){
                n-=10;
                str+="X";
            }
            else if(n>=9){
                n-=9;
                str+="IX";
            }
            else if(n>=5){
                n-=5;
                str+="V";
            }
            else if(n>=4){
                n-=4;
                str+="IV";
            }
            else if(n>=1){
                n-=1;
                str+="I";
            }
        }    
        output.innerText =str;   
    }
}