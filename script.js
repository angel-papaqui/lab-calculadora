function add(num1, num2){
    return num1 + num2;
}
//let responseAdd = add(10,5)
//console.log(responseAdd);

function substract(num1, num2){
    return num1 - num2;
}
//let responseSubs = substract(5,5)
//console.log(responseSubs);

function multiply(num1, num2){
    return num1 * num2;
}
//let responseMult = multiply(5,5)
//console.log(responseMult);

function divide(num1, num2){
    return num1 / num2;
}
//let responseDiv = divide(5,5)
//console.log(responseDiv);

let num1 = parseFloat(prompt('Ingresa un numero'));
let num2 = parseFloat(prompt('Ingresa otro numero'));
let resultAdd = add(num1, num2);
let resultSubs = substract(num1, num2);
let resultMult = multiply(num1, num2);
let resultDiv = divide(num1, num2);

//revisar para que el usuario vuelva a agregar solo números en caso de que escriba una letra, para evitar que el resultado sea NaN
//if (isNaN(num1) || isNaN(num2)){
    //alert("Escribe solo numeros");
    //let num1 = parseFloat(prompt('Ingresa un numero'));
    //let num2 = parseFloat(prompt('Ingresa otro numero'));
//}

document.body.innerText = `La suma es: ${resultAdd}; la resta es ${resultSubs}; la multiplicacion es ${resultMult}; La division es ${resultDiv}`;

