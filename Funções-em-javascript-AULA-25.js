// Saudação com fallback
function enviarSaudacao(nome = "Visitante") {
    return `Olá, ${nome}!`;
};

// Verificar par ou impar 
function verificarParOuImpar(numero) {
    if (Number.isInteger(numero)) {
        if (numero % 2 === 0) {
            return true;
        }
    }
}

// Contador de vogais

function contarVogais(texto){
    const textoMinusculo = texto.toLowerCase();
    let contador = 0;

    for (let c of textoMinusculo){
        if("aeiou".includes(c)){
            contador++;
        }
    }
    return contador;
}

// Conversão de temperatura
function celsiusParaFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function fahrenheitParaCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5/9;
}

function menuTemperatura() {
    const opcao = prompt("Escolha a conversão:\n1. Celsius para Fahrenheit\n2. Fahrenheit para Celsius");
    const temperatura = Number(prompt("Digite a temperatura:"));

    if (isNaN(temperatura)) {
    alert("Temperatura inválida!");
    return;
}
    switch (opcao) {
        case "1":
            const fahrenheit = celsiusParaFahrenheit(temperatura);
            alert(`${temperatura}°C é igual a ${fahrenheit.toFixed(2)}°F`);
            break;
        case "2":
            const celsius = fahrenheitParaCelsius(temperatura);
            alert(`${temperatura}°F é igual a ${celsius.toFixed(2)}°C`);
            break;
        default:
            alert("Opção inválida!");
    }
}

// ARROW FUNCTION
//Calculo de desconto ANTIGO

const calcularDesconto = (preco, desconto) => {
let c = 1;
    while (c=== 1){
    if(isNaN(preco) || preco < 0) {
        alert("Preço inválido");
        let novoPreco = Number(prompt("Digite o preço novamente:"));
        preco = novoPreco;
    }
    else if (desconto < 0 || desconto > 100 || isNaN(desconto)) {
        alert("Desconto deve estar entre 0 e 100");
        let novoDesconto = Number(prompt("Digite o desconto novamente:"));
        desconto = novoDesconto;
    }
    else {
        const valorDesconto = preco * (desconto / 100);
        const precoFinal = preco - valorDesconto;
        alert(`O preço final com desconto é: R$ ${precoFinal.toFixed(2)}`);
        c = 0;
        return precoFinal;
    }
}
}

// Calculo de desconto NOVO
//// Obs.: validação/erro fica na função; leitura e UI (prompt/alert) ficam fora para separar responsabilidades. Coloquei isso, e fiz uma nova função para mostrar um aprendizado que eu tive, priorizando questões de clareza e boas práticas de programação.

const calcularDescontoNovo = (preco, desconto) => {
    if (isNaN(preco) || preco < 0) {
        return null;
    }

    if (isNaN(desconto) || desconto < 0 || desconto > 100) {
        return null;
    }

    const valorDesconto = preco * (desconto / 100);
    const precoFinal = preco - valorDesconto;

    return precoFinal;
};

// Maior que zero
const maiorqueZero = (numero) => numero > 0;

//Area do quadrado

const calcularAreaQuadrado = (lado) => {
    if (isNaN(lado) || lado < 0) {
        return null;
    }

    return lado * lado;
};

// TESTES

// Saudação
console.log(enviarSaudacao("Jairo"));
console.log(enviarSaudacao("Beatriz"));
console.log(enviarSaudacao());

// Par ou ímpar
console.log(verificarParOuImpar(8));
console.log(verificarParOuImpar(11));
console.log(verificarParOuImpar(0));

// Vogais
console.log(contarVogais("Programacao"));

// Temperatura
console.log(celsiusParaFahrenheit(30));
console.log(fahrenheitParaCelsius(86));

// Desconto
console.log(calcularDescontoNovo(100, 15));

// Maior que zero
console.log(maiorqueZero(5));
console.log(maiorqueZero(-3));
console.log(maiorqueZero(0));

// Área do quadrado
console.log(calcularAreaQuadrado(4));
console.log(calcularAreaQuadrado(6));
