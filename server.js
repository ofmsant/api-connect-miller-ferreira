const express = require('express');
const app = express();
const PORT = 3000;
const userRoutes = require('./src/routes/userRoutes');

// Middleware global para interpretar requisições em formato JSON
app.use(express.json());

// Registra as rotas de usuários na aplicação
app.use('/', userRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});