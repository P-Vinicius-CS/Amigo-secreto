//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let amigos = [];

function adicionarAmigo() {
  const input = document.getElementById("amigo");
  const nome = input.value.trim();

  if (nome === "") {
    alert("Por favor, insira um nome válido!");
    return;
  }

  amigos.push(nome); // adiciona ao array
  input.value = ""; // limpa o campo
  atualizarLista(); // atualiza a exibição
}

function atualizarLista() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = ""; // limpa lista antes de recriar

  amigos.forEach((amigo, index) => {
    const item = document.createElement("li");
    item.textContent = amigo;
    lista.appendChild(item);
  });
}

function sortearAmigo() {
  if (amigos.length === 0) {
    alert("A lista está vazia! Adicione nomes antes de sortear.");
    return;
  }

  const indiceSorteado = Math.floor(Math.random() * amigos.length);
  const resultado = amigos[indiceSorteado];

  // Exibe o resultado
  const resultadoLista = document.getElementById("resultado");
  resultadoLista.innerHTML = `<li>🎉 O amigo secreto é: <strong>${resultado}</strong> 🎉</li>`;
}