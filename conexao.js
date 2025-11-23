const mongoose = require('mongoose');

const url = "mongodb://127.0.0.1:27017/livraria";


mongoose.connect(url)
  .then(() => console.log("MongoDB conectado com sucesso!"))
  .catch(err => console.error("Erro de conexão MongoDB:", err));

module.exports = mongoose;
