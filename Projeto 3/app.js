const express = require ("express");
const app = express();
const PORT = 3002;
app.listen(PORT, () => {
    console.log(`Servidor - Projeto 3/Servidor de Pedidos, respondendo na porta ${PORT}`)
})