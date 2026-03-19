const lista = document.getElementById("listagem");

document
  .getElementById("novatarefa")
  .addEventListener("click", adicionarTarefa);

function adicionarTarefa() {
  const texto = document.getElementById("tarefa").value;

  const item = document.createElement("li");

  item.textContent = texto;

  lista.appendChild(item);
}
