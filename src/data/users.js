// Estrutura de dados em memória (array de objetos)
// Simula uma tabela de usuários enquanto o servidor estiver em execução
let users = [
  {
    id: 1,
    nome: 'Miller Ferreira',
    email: 'miller@example.com'
  },
  {
    id: 2,
    nome: 'Ana Souza',
    email: 'ana@example.com'
  }
];

// Controla o próximo ID disponível para novos cadastros
// Inicializado com base no maior ID já existente no array
let nextId = users.length > 0
  ? Math.max(...users.map(user => user.id)) + 1
  : 1;

// Função responsável por gerar um ID único e incremental
function generateId() {
  const id = nextId;
  nextId += 1;
  return id;
}

module.exports = {
  users,
  generateId
};