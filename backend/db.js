const { Pool } = require("pg");

let pool;

function connect() {
  if (!pool) {
    pool = new Pool({
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      database: process.env.DB_NAME,
    });

    console.log("Pool de conexões criado");
  }

  return pool;
}

module.exports = {
  connect
};
