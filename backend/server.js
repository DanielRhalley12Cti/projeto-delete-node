console.log('server.js starting');
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Conectar ao MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/produtosDB")
  .then(() => console.log("MongoDB conectado"))
  .catch(err => console.log(err));

// Modelo Produto
const Produto = mongoose.model("Produto", {
  nome: String,
  preco: Number
});

// ROTA GET (listar produtos)
app.get("/produtos", async (req, res) => {
  const produtos = await Produto.find();
  res.json(produtos);
});
// ROTA PARA CRIAR PRODUTO
app.get("/criar", async (req, res) => {
  try {
    const novoProduto = new Produto({
      nome: "Mouse Gamer",
      preco: 150
    });

    await novoProduto.save();

    res.json({ mensagem: "Produto criado com sucesso!" });c
  } catch (erro) {
    res.status(500).json({ erro: "Erro ao criar produto" });
  }
});
// ROTA DELETE (APAGAR PRODUTO)
app.delete("/produtos/:id", async (req, res) => {
  try {
    await Produto.findByIdAndDelete(req.params.id);
    res.json({ mensagem: "Produto deletado com sucesso!" });
  } catch (error) {
    res.status(500).json({ erro: "Erro ao deletar produto" });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});

