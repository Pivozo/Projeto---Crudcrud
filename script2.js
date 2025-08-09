const listarClientes = document.getElementById("listaClientes");
const URL = "https://688f631ff21ab1769f89054a.mockapi.io/clientes";

// Classe Cliente
class Cliente {
    constructor(nome, email) {
        this.nome = nome;
        this.email = email;
    }
}

// Carregar clientes na tela
function carregarClientes() {
    listarClientes.innerHTML = ""; // Limpa antes de preencher

    fetch(URL)
        .then(resposta => resposta.json())
        .then(clientes => {
            clientes.forEach(cliente => {
                const item = document.createElement("li");
                item.innerHTML = `
                    ${cliente.nome}, ${cliente.email} 
                    <button class="btnExcluir" data-id="${cliente.id}">X</button>
                `;
                listarClientes.appendChild(item);
            });

            // Adiciona evento para cada botão de exclusão
            document.querySelectorAll(".btnExcluir").forEach(btn => {
                btn.addEventListener("click", () => {
                    const id = btn.getAttribute("data-id");
                    excluirCliente(id);
                });
            });
        });
}

// Cadastrar novo cliente
document.getElementById("botaoAdd").addEventListener("click", () => {
    const nome = document.getElementById("NomeCliente").value.trim();
    const email = document.getElementById("EmailCliente").value.trim();

    if (!nome || !email) {
        alert("Preencha todos os campos!");
        return;
    }

    const novoCliente = new Cliente(nome, email);

    fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novoCliente)
    })
    .then(res => res.json())
    .then(() => {
        document.getElementById("NomeCliente").value = "";
        document.getElementById("EmailCliente").value = "";
        carregarClientes();
    })
    .catch(err => console.error("Erro ao cadastrar:", err));
});

// Excluir cliente
function excluirCliente(id) {
    fetch(`${URL}/${id}`, {
        method: "DELETE"
    })
    .then(() => carregarClientes())
    .catch(err => console.error("Erro ao excluir:", err));
}

// Inicializa listagem ao carregar a página
carregarClientes();