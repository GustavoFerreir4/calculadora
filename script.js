let num_buttons = document.getElementsByClassName("num_key")
let op_buttons  = document.getElementsByClassName("op_key")
let display     = document.getElementById("display")

let expression = ""
let currentValue = ""
let operations = ["+", "-", "*", "/"]

function type( number ){
    if( !currentValue ){
        currentValue = number
        return currentValue
    }

    currentValue += number
    return currentValue
}

function typeOperation( operator ){
    expression +=  currentValue
    for(op of op_buttons){
        if (op.innerHTML == expression[expression.length - 1]){
            const newExp = expression.substring(0, expression.length - 1)
            expression = newExp + operator
            return 
        }
    }
    currentValue = ""
    expression += operator
}

function updateDisplay(cv, exp){
    display.innerHTML = `
    <p id="expression">${exp}</p> <p id="currentValue">${cv}</p>
    `
}
for(let i = 0; i < num_buttons.length ; i++){
    num_buttons[i].addEventListener('click', () => {
        type(num_buttons[i].innerHTML)
        updateDisplay(currentValue, expression)
    })
}
for(let i = 0; i < op_buttons.length; i++){
    op_buttons[i].addEventListener('click', () => {
        typeOperation(op_buttons[i].innerHTML)
        updateDisplay(currentValue, expression)
    })
}

function clearDisplay(){
    expression = ""
    currentValue = ""
    updateDisplay(currentValue, expression)
}

function del(){
    const newCV = currentValue.substring(0, currentValue.length - 1)
    currentValue = newCV
    updateDisplay(currentValue, expression)
}

function calculate(){
    expression += currentValue
    const result = eval(expression)
    currentValue = result
    expression = ""
    updateDisplay(currentValue, expression)
}

function dot(){
    if(currentValue.includes(".")){
        return False
    }else{
        currentValue += '.'
    }
    
    updateDisplay(expression, currentValue)
}

function switchSign(){
    if(currentValue.includes("-")){
        currentValue = currentValue.substring(2, currentValue.length-1)
    }else{
        currentValue = `(-${currentValue})`
    }
    updateDisplay(currentValue, expression)
}

function percentage(){
    currentValue = eval(currentValue + "/ 100")
    updateDisplay(currentValue, expression)
}

// 12/100 => 0.12