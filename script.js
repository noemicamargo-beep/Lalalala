// script.js

let litros = 0;

// A cada segundo aumenta o desperdício
setInterval(() => {
  litros += Math.floor(Math.random() * 50) + 10;

  document.getElementById("litros").innerText =
    litros.toLocaleString("pt-BR");
}, 1000);


// Função para reiniciar
function reiniciarContador(){
  litros = 0;

  document.getElementById("litros").innerText = litros;
}
