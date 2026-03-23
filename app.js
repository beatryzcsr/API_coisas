const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const coisasRoutes = require('./src/routes/CoisaRoutes');

app.use('/coisas', coisasRoutes);


//rota raíz
app.get('/', (req, res) => {
  res.json({ 
    mensagem: 'API de coisas com SQLite - RODANDO!',
  });
});

//iniciando server
app.listen(PORT, () => {
  console.log('🚀 Servidor rodando!');
  console.log(`📍 URL: http://localhost:${PORT}`);
});
