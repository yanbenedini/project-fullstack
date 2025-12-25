const express = require("express");
require("dotenv").config();
const db = require("./db");
const customer_repository = require("./repositories/customer_repository");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const port = process.env.PORT;

app.get("/", (req, res) => {
  res.status(200);
  res.send({
    message: "eu sou json",
  });
});

app.get("/customer/:id", async (req, res) => {
  try {
    const customer = await customer_repository.selectCustomer(req.params.id);
    res.status(200).json(customer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar cliente" });
  }
});

app.get("/customers", async (req, res) => {
  try {
    const customers = await customer_repository.selectCustomers();
    res.status(200).json(customers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar clientes" });
  }
});

app.post("/customers", async (req, res) => {
  try {
    await customer_repository.insertCustomer(req.body);
    res.status(201);
    res.json({ message: "cliente cadastrado com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao cadastrar cliente" });
  }
});

app.put("/customer/:id", async (req, res) => {
  try {
    await customer_repository.updateCustomer(req.params.id, req.body);
    res.status(200);
    res.json({ message: "cliente atualizado com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao atualizar cliente" });
  }
});

app.patch("/customer/:id", async (req, res) => {
  try {
    await customer_repository.patchCustomer(req.params.id, req.body);
    res
      .status(200)
      .json({ message: "cliente atualizado parcialmente com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao atualizar cliente" });
  }
});

app.delete("/customer/:id", async (req, res) => {
  try {
    await customer_repository.deleteCustomer(req.params.id);
    res.status(200);
    res.json({ message: "cliente excluído com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao deletar cliente" });
  }
});

app.listen(port, () => {
  console.log(`servidor rodando na porta ${port}`);
});
