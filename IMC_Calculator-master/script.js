const form = document.getElementById("form");

const resultado = document.createElement("p");
form.appendChild(resultado);

const CalcularIMC = (altura, peso) => {
  return peso / altura ** 2;
};

const IMC = (imc) => {
  if (imc >= 16 && imc <= 16.99) return "Baixo peso grave";
  else if (imc >= 17 && imc <= 18.49) return "Baixo peso";
  else if (imc >= 18.5 && imc <= 24.99) return "Peso normal";
  else if (imc >= 25 && imc <= 29.99) return "Sobrepeso";
  else if (imc >= 30 && imc <= 34.99) return "Obesidade grau I";
  else if (imc >= 35 && imc <= 39.99) return "Obesidade grau II";
  else if (imc >= 40) return "Obesidade grau III";
  else return "Baixo peso muito grave";
};

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nome = document.getElementById("nome").value;
  const altura = Number(document.getElementById("altura").value) / 100;
  const peso = Number(document.getElementById("peso").value);

  const imc = CalcularIMC(altura, peso);
  const classificacao = IMC(imc); // ✅ variável separada

  // Cor de acordo com a classificação para maior destaque

  let cor = ''
  if (classificacao.includes("Sobrepeso")) {
    cor = "orange";
  } else if (classificacao.includes("Obesidade")) {
    cor = "red";
  } else if (classificacao.includes("Baixo peso")) {
    cor = "blue";
  } else{
    cor = "green";
  }
    resultado.innerHTML = `<p>${nome} possui IMC <span style="color:${cor}">${imc.toFixed(2)}</span> classificado como <span style="color:${cor}">${classificacao}</span></p>`
});
