const equalButton = document.querySelector("#equal");
const input = document.querySelector(".input");
const clearButton = document.querySelector("#clearButton");
const backSpace = document.querySelector("#backspace");
const buttons = document.querySelectorAll(".buttonStyle");
const operatorButtons = document.querySelectorAll(".operatorStyle");
const error = document.querySelector(".errorMsg");

function addChar(chr) {
    switch (chr) {
        case "/": chr = "÷"; break;
        case "*": chr = "×"; break;
    }
    if (input.value === "0") {
        if (Number(chr) || String(chr) === "-"){
            input.value = chr
        }
        else {
            input.value += chr
        }
    }
    else {
        input.value += chr
    }
}

function operationResult() {
    if (input.value === "0") {
        input.value = "0"
    }
    else if (input.value === "-") {
        input.value = "-"
    }
    else if (Number(input.value[input.value.length - 1]) || input.value[input.value.length - 1] == "0") {
        for (let i = 0; i < input.value.length; i++){
            if (input.value[i] === "×") {
                input.value = input.value.replace(input.value[i], "*")
            }
            else if (input.value[i] === "÷") {
                input.value = input.value.replace(input.value[i], "/")
            }
        }
        input.value = eval(input.value);
    }   
    else {
        console.log("end of input is not a number!")
    }
}

function clickedButton(target) {
    target.style = "opacity: 0.8"
    setTimeout(() => {
        target.style = "opacity: none"
    }, 0.1 * 1000);
}

function operatorsTogether(first, second) {
    return 0;
}

function operatorHandler(target) {
    input.value = input.value.replace(target, "")
}

backSpace.addEventListener("click", () => {
    input.value = input.value.substring(0, input.value.length - 1);
    if (input.value.length < 1) {
        input.value = "0";
    }
})

equalButton.addEventListener("click", () => {
    operationResult();
})

clearButton.addEventListener("click", () => {
    input.value = "0";
})

document.addEventListener("keydown", (e) => {
    if (Number(e.key)){
        if (input.value === "0") {
            input.value = input.value.replace("0", "")
        }
    }
    switch (e.key) {
        case "c": 
            clickedButton(buttons[1])
            input.value = "0"; 
            break;
        case "=":
            clickedButton(operatorButtons[4])
            operationResult();
            break;
            
        case "Backspace": 
            clickedButton(buttons[0])
            input.value = input.value.substring(0, input.value.length - 1);
            if (input.value.length < 1) {
                input.value = "0";
            }
            break;

        case "+": 
            clickedButton(operatorButtons[3])
            input.value += "+"; 
            break;
        case "-": 
            clickedButton(operatorButtons[2])
            if (input.value === "0"){
                input.value = "-"
            }
            else {
                input.value += "-"; 
            }
            break;

        case "*":
            clickedButton(operatorButtons[1]) 
            input.value += "×"; 
            break;
        case "/": 
            clickedButton(operatorButtons[0])
            input.value += "÷"; 
            break;
        case "%": 
            clickedButton(buttons[2])
            input.value += "%"; 
            break;
        case ".": 
            clickedButton(buttons[14])
            input.value += "."; 
            break;
        
        case "1": clickedButton(buttons[9]); input.value += "1";  break;
        case "2": clickedButton(buttons[10]);input.value += "2"; break;
        case "3": clickedButton(buttons[11]);input.value += "3"; break;
        case "4": clickedButton(buttons[6]);input.value += "4"; break;
        case "5": clickedButton(buttons[7]);input.value += "5"; break;
        case "6": clickedButton(buttons[8]);input.value += "6"; break;
        case "7": clickedButton(buttons[3]);input.value += "7"; break;
        case "8": clickedButton(buttons[4]);input.value += "8"; break;
        case "9": clickedButton(buttons[5]);input.value += "9"; break;
        case "0": clickedButton(buttons[13]);input.value += "0"; break;
    } 
})