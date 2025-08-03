const URL = "https://crudcrud.com/api/c19f052b31604a21ae49f87d012fe101/clientes";

class Cliente {
    constructor(nome, email) {
        this.nome = nome;
        this.email = email;
    }
}

// Função para cadastrar cliente
document.querySelector('button').addEventListener('click', async () => {
    const nome = document.getElementById('NomeCliente').value.trim();
    const email = document.getElementById('EmailCliente').value.trim();

    if (!nome || !email) {
        alert('Preencha todos os campos!');
        return;
    }

    const novoCliente = new Cliente(nome, email);

    try {
        const resposta = await fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoCliente)
        });

        if (!resposta.ok) throw new Error('Erro ao cadastrar');

        listarClientes(); // Atualiza lista
        document.getElementById('NomeCliente').value = '';
        document.getElementById('EmailCliente').value = '';
    } catch (erro) {
        console.error(erro);
    }
});

// Função para listar clientes
async function listarClientes() {
    try {
        const resposta = await fetch(URL);
        const clientes = await resposta.json();

        const lista = document.querySelector('ul');
        lista.innerHTML = '';

        clientes.forEach(cliente => {
            const li = document.createElement('li');
            li.textContent = `${cliente.nome} - ${cliente.email}`;

            const btnExcluir = document.createElement('button');
            btnExcluir.textContent = 'Excluir';
            btnExcluir.style.marginLeft = '10px';
            btnExcluir.style.backgroundColor = 'darkred';

            btnExcluir.addEventListener('click', () => excluirCliente(cliente._id));

            li.appendChild(btnExcluir);
            lista.appendChild(li);
        });
    } catch (erro) {
        console.error('Erro ao listar clientes:', erro);
    }
}

// Função para excluir cliente
async function excluirCliente(id) {
    try {
        await fetch(`${URL}/${id}`, {
            method: 'DELETE'
        });
        listarClientes(); // Atualiza lista
    } catch (erro) {
        console.error('Erro ao excluir cliente:', erro);
    }
}

// Carrega clientes ao abrir a página
listarClientes();