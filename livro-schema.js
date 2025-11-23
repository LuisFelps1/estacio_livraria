const banco = require('./conexao');
const mongoose = require('mongoose');

const LivroSchema = new mongoose.Schema({
  titulo: String,
  autor: String,
  ano: Number,
}, {
  collection: 'livros'
});


const Livro = banco.model('Livro', LivroSchema);


module.exports = Livro;
