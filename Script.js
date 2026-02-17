const numBox = document.getElementById("numBox");
const celcius = document.getElementById("celcius");
const fahrenheit = document.getElementById("fahrenheit");
const answer = document.getElementById("answer");
let temp;


function Convert(){
    temp = Number(numBox.value);
    if(celcius.checked){
        
        temp = (temp - 32) * (5/9);
        answer.textContent = temp.toFixed(1) + "°C";
    }
    else if(fahrenheit.checked){
        temp = temp * 9/5 + 32;
        answer.textContent = temp + "°F";
    }
    else{
        answer.textContent = `Please Select`
    }
}