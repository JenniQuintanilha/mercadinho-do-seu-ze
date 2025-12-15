const express = require('express');
const cors = require('cors');
const app = express();
const produtoRoutes = require('./routes/produtoRoutes');
require('dotenv').config();

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas
app.use('/api/produtos', produtoRoutes);

// Rota de health check
app.get('/', (req, res) => {
  res.json({ message: 'API do Mercadinho do Seu Zé está funcionando!' });
});

// Tratamento de erros
app.use((err, req, res, next) => {
  console.error('Erro interno:', err);
  res.status(500).json({ error: 'Erro interno do servidor' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`🚀 Servidor rodando na porta ${port}`));