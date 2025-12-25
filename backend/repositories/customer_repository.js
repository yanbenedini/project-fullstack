const db = require("../db");

async function selectCustomers() {
  const pool = db.connect();
  const res = await pool.query("SELECT * FROM clientes");
  return res.rows;
}

async function selectCustomer(id) {
  const pool = db.connect();
  const res = await pool.query("SELECT * FROM clientes WHERE id=$1", [id]);
  return res.rows;
}

async function insertCustomer(customer) {
  const pool = db.connect();
  const sql = "INSERT INTO clientes (nome, idade) VALUES ($1, $2)"
  const values = [customer.nome, customer.idade];
  await pool.query(sql, values);
}

async function updateCustomer(id, customer) {
  const pool = db.connect();
  const sql = "UPDATE clientes SET nome=$1, idade=$2 WHERE id=$3";
  const values = [customer.nome, customer.idade, id];
  await pool.query(sql, values);
}

async function deleteCustomer(id) {
  const pool = db.connect();
  const sql = "DELETE FROM clientes WHERE id=$1";
  const values = [id];
  await pool.query(sql, values);
}

async function patchCustomer(id, customer) {
  const pool = db.connect();

  const fields = [];
  const values = [];
  let index = 1;

  if (customer.nome !== undefined) {
    fields.push(`nome=$${index}`);
    values.push(customer.nome);
    index++;
  }

  if (customer.idade !== undefined) {
    fields.push(`idade=$${index}`);
    values.push(customer.idade);
    index++;
  }

  if (fields.length === 0) {
    return; // nada para atualizar
  }

  const sql = `
    UPDATE clientes
    SET ${fields.join(", ")}
    WHERE id=$${index}
  `;

  values.push(id);

  await pool.query(sql, values);
}

module.exports = {
  selectCustomers,
  selectCustomer,
  insertCustomer,
  deleteCustomer,
  updateCustomer,
  patchCustomer
};
