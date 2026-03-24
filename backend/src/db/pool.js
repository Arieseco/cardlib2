const { Pool } = require("pg");

function resolveConnectionString() {
  if (process.env.NODE_ENV === "test" && process.env.DATABASE_URL_TEST) {
    return process.env.DATABASE_URL_TEST;
  }
  return process.env.DATABASE_URL;
}

const connectionString = resolveConnectionString();

const pool = new Pool({
  connectionString,
});

module.exports = { pool };
