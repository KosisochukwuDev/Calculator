// function numbers(){
//     const firstValue = Number(document.getElementById('first').value);
//     const secondValue = Number(document.getElementById('second').value);
//     const result = document.getElementById('display');
//     return (firstValue, secondValue, result);
// }

function calculate(operations){
    const firstValue = Number(document.getElementById('first').value);
    const secondValue = Number(document.getElementById('second').value);
    const result = document.getElementById('display');
    switch(operations){
        case 'add':
            result.innerText = firstValue + secondValue;
            break;
        case "subtract":
            result.innerText = firstValue - secondValue;
            break;
        case "multiply":
            result.innerText = firstValue * secondValue;
            break;
        case "divide":
            result.innerText = firstValue / secondValue;
            break;        
    }
}

