// Seção - 1. If / Else – Verificador de número positivo, negativo ou zero


function verificarNumero() {
    let numero1 = 80;

    if (numero1 > 0) {
        document.getElementById("resultado1").innerHTML = "O número é positivo.";
        console.log("O número é positivo.");
    }
    else if (numero1 < 0) {
        document.getElementById("resultado1").innerHTML = "O número é negativo.";
        console.log("O número é negativo.");
    }
    else {
        document.getElementById("resultado1").innerHTML = "O número é igual a zero.";
        console.log("O número é igual a zero.");
    }
}
verificarNumero();


// Seção - 2. If / Else – Verificar maioridade
let idade = 10
if (idade >= 18) {
    document.getElementById("resultado2").innerHTML = "Você é maior de idade.";
    console.log("Você é maior de idade")
} else {
    document.getElementById("resultado2").innerHTML = "Você não é maior de idade.";
    console.log("Você não é maior de idade")
}


// Seção - 3. If / Else – Verificar número par ou ímpar
let numero2 = 7

if (numero2 % 2 === 0) {
    document.getElementById("resultado3").innerHTML = "O número é par";
    console.log("O número é par")

}
else {
    document.getElementById("resultado3").innerHTML = "O número é impar";
    console.log("O número é impar")
}


// Seção - 4. If / Else If – Comparar dois números
let valor1 = 5;
let valor2 = 5;

if (valor1 > valor2) {
    document.getElementById("resultado4").innerHTML = "O primeiro número é maior.";
    console.log("O primeiro número é maior.");
}
else if (valor2 > valor1) {
    document.getElementById("resultado4").innerHTML = "O segundo número é maior.";
    console.log("O segundo número é maior.");
}
else {
    document.getElementById("resultado4").innerHTML = "Ambos os números são iguais.";
    console.log("Ambos os números são iguais.");
}


// Seção - 5. If Encadeado – Classificação de nota
let nota = 16

if (nota < 0 || nota > 10) { // se a nota for menor que 0 ou maior que 10, ela é inválida, utilizei assim, para usar o else no final

    document.getElementById("resultado5").innerHTML = "Nota inválida";
    console.log("Nota inválida");

} else if (nota >= 8) {
    document.getElementById("resultado5").innerHTML = "Alta";
    console.log("Alta");

} else if (nota >= 5) {
    document.getElementById("resultado5").innerHTML = "Média";
    console.log("Média");

} else {
    document.getElementById("resultado5").innerHTML = "Baixa";
    console.log("Baixa");
}


// Seção - 6. If Encadeado – Calculadora de IMC
let peso = 70;
let altura = 1.80;
let imc = peso / (altura * altura);

if (imc < 18.5) {
document.getElementById("resultado6").innerHTML = "Abaixo do peso";
console.log("IMC:", imc);

} else if (imc < 25) {
document.getElementById("resultado6").innerHTML = "Peso normal";
console.log("IMC:", imc);

} else {
    document.getElementById("resultado6").innerHTML = "Acima do peso";
console.log("IMC:", imc);
}

// Seção - 7. Switch – Calculadora simples
let number1 = 100;
let number2 = 5;
let operacao = "*";

 switch (operacao) {
        case "+":
            document.getElementById("resultado7").innerHTML = number1 + number2;
            console.log(number1 + number2);
            break;

        case "-":
            document.getElementById("resultado7").innerHTML = number1 - number2;
            console.log(number1 - number2);
            break;

        case "*":
            document.getElementById("resultado7").innerHTML = number1 * number2;
            console.log(number1 * number2);
            break;

        case "/":
            document.getElementById("resultado7").innerHTML = number1 / number2;
            console.log(number1 / number2);
            break;

        default:
            document.getElementById("resultado7").innerHTML = "Operação inválida";
            console.log("Operação inválida");
    }


    // Seção - 8. Switch – Dia da semana
    let dia = 1;

switch (dia) {
    case 1:
        document.getElementById("resultado8").innerHTML = "Domingo - sem aula do Mago";
        console.log("Domingo - sem aula do Mago");
        break;

    case 2:
        document.getElementById("resultado8").innerHTML = "Segunda-feira - aulão do Mago";
        console.log("Segunda-feira - aulão do Mago");
        break;

    case 3:
        document.getElementById("resultado8").innerHTML = "Terça-feira - aulão do Mago";
        console.log("Terça-feira - aulão do Mago");
        break;

    case 4:
        document.getElementById("resultado8").innerHTML = "Quarta-feira - aulão do Mago";
        console.log("Quarta-feira - aulão do Mago");
        break;

    case 5:
        document.getElementById("resultado8").innerHTML = "Quinta-feira - aulão do Mago";
        console.log("Quinta-feira - aulão do Mago");
        break;

    case 6:
        document.getElementById("resultado8").innerHTML = "Sexta-feira - aulão do Mago";
        console.log("Sexta-feira - aulão do Mago");
        break;

    case 7:
        document.getElementById("resultado8").innerHTML = "Sábado - aulão do Mago";
        console.log("Sábado");
        break;

    default:
        document.getElementById("resultado8").innerHTML = "Dia inválido";
        console.log("Dia inválido");
}

// Seção - 9. If – Verificar múltiplos
let numb1 = 20;
let numb2 = 5;

if (numb1 % numb2 === 0) {
    document.getElementById("resultado9").innerHTML = "O primeiro número é múltiplo do segundo.";
    console.log("O primeiro número é múltiplo do segundo.");
} else {
    document.getElementById("resultado9").innerHTML = "O primeiro número não é múltiplo do segundo.";
    console.log("O primeiro número não é múltiplo do segundo.");
}


// Seção - 10. If / Else – Sistema de login simples
let usuario = "Débora";
let senha = "1234";

if (usuario === "Débora" && senha === "1234") {
    document.getElementById("resultado10").innerHTML = "Login bem-sucedido!";
    console.log("Login bem-sucedido!");
} else {
    document.getElementById("resultado10").innerHTML = "Usuário ou senha incorretos.";
    console.log("Usuário ou senha incorretos.");
}
