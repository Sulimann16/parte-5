const db = require('./database')
const NOME_ARQUIVO = 'clientes'
function criarClientes(nome, email, categoria) {
    return {
        id: Date.now(),
        nome: nome,
        email: email,
        categoria: categoria, // VIP ou comum
    }
}

function cadastrarCliente(cliente) {
    const lista = db.lerArquivo(NOME_ARQUIVO)

    lista.push(cliente)
    db.salvarArquivo(NOME_ARQUIVO, lista)

    console.log("Sucesso: Cliente cadastrado")
}

function listarClientes() {
    return db.lerArquivo(NOME_ARQUIVO)
}

function buscaPorId(id) {
    const lista = db.lerArquivo(NOME_ARQUIVO)
    const cliente = lista.find((cliente) => {
     return cliente.id === id
    })
}

module.exports = {
    criarClientes,
    cadastrarCliente,
    listarClientes,
    buscaPorId
}