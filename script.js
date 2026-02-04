const nomeInput = document.getElementById("nome");
const alturaInput = document.getElementById("altura");
const pesoInput = document.getElementById("Peso");
const resultado = document.getElementById("resultado");
const botaoCalcular = document.getElementById("calcular");

function imc() {
    if (!nomeInput.value || !alturaInput.value || !pesoInput.value) {
        resultado.textContent = "PREENCHA OS VALORES!!";
        return;
    }

    const peso = Number(pesoInput.value.replace(',', '.'));
    let altura = Number(alturaInput.value.replace(',', '.'));
    
    if (altura > 3) altura = altura / 100;
    

    if (peso <= 0 || altura <= 0) {
        resultado.textContent = "Valores devem ser positivos!";
        return;
    }

    const valorIMC = peso / (altura * altura);
    resultado.textContent = `Olá: ${nomeInput.value} \n  SEU IMC:${valorIMC.toFixed(2)}`;
}

botaoCalcular.addEventListener("click", imc);