const botao = document.querySelector(".botao");
const divTexto = document.querySelector(".container-carregando");
const novoElemento = document.createElement("p");

function carregarArquivo() {
  divTexto.appendChild(novoElemento);

  novoElemento.innerText = "Carregando...";
  novoElemento.classList.add("ativo");
  setTimeout(() => {
    novoElemento.innerText = "Carregamento Concluído";
    botao.style.backgroundColor = "green";
    botao.style.border = "none";
    botao.innerText = "Carregado";
    botao.disabled = true;
  }, 3000);
}

botao.addEventListener("click", carregarArquivo);
