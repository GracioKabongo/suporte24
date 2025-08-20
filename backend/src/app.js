// backend/src/app.js
const express = require('express');
const dotenv = require('dotenv');
const { Pool } = require('pg');

dotenv.config();

const app = express();
app.use(express.json());

// Configuração do banco de dados
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Exemplo de rota
app.get('/', (req, res) => {
  res.send('API do Comserv App está funcionando!');
});

// Exemplo de rota para testar conexão com o DB
app.get('/test-db', async (req, res) => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW()');
    client.release();
    res.json({ message: 'Conexão com o banco de dados bem-sucedida!', time: result.rows[0].now });
  } catch (err) {
    console.error('Erro ao conectar ao banco de dados', err);
    res.status(500).json({ error: 'Erro ao conectar ao banco de dados' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor backend rodando na porta ${PORT}`);
});


