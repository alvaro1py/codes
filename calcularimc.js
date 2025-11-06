function calcularimc() {

  let peso = parseFloat(document.getElementById("peso").value);
  let altura = parseFloat(document.getElementById("altura").value);

  //processamento


  if (!peso || !altura || peso <= 0 || altura <= 0) {
    document.getElementById("Resultado").textContent = "Por favor, insira valores válidos.";
    return;
  }

  let imc = peso / (altura * altura);
  let classificacao = "";

  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imc < 25) {
    classificacao = "Peso ideal";
  } else {
    classificacao = "Acima do peso";
  }

  document.getElementById("Resultado").textContent =
    `Seu IMC é ${imc.toFixed(2)} (${classificacao}).`;

  //saida

  document.getElementById("IMC").textContent = "Seu IMC é: " + imc

}