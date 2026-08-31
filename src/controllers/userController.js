const { users, generateId } = require('../data/users');

function listUsers(req, res) {
  res.status(200).json({ data: users });
}

// POST /users - Cadastra um novo usuário, com validação de campos obrigatórios
function createUser(req, res) {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({
      error: 'Os campos "nome" e "email" são obrigatórios.'
    });
  }

  const newUser = {
    id: generateId(),
    nome,
    email
  };

  users.push(newUser);

  res.status(201).json({ data: newUser });
}

function getUserById(req, res) {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ error: 'Usuário não encontrado' });
  }

  res.status(200).json({ data: user });
}

function updateUser(req, res) {
  const id = parseInt(req.params.id);
  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Usuário não encontrado' });
  }

  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({
      error: 'Os campos "nome" e "email" são obrigatórios.'
    });
  }

  users[index] = { id, nome, email };

  res.status(200).json({ data: users[index] });
}

function deleteUser(req, res) {
  const id = parseInt(req.params.id);
  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Usuário não encontrado' });
  }

  users.splice(index, 1);

  res.status(204).send();
}

module.exports = {
  listUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser
};