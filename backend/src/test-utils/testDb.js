const fs = require("fs/promises");
const path = require("path");
const { Client } = require("pg");
const { pool } = require("../db/pool");

function getTestDbUrl() {
  const url = process.env.DATABASE_URL_TEST;
  if (!url) {
    throw new Error("DATABASE_URL_TEST is required for integration tests");
  }
  return url;
}

async function ensureTestDatabase() {
  const testDbUrl = new URL(getTestDbUrl());
  const dbName = testDbUrl.pathname.replace("/", "");

  const adminUrl = new URL(testDbUrl.toString());
  adminUrl.pathname = "/postgres";

  const adminClient = new Client({ connectionString: adminUrl.toString() });
  await adminClient.connect();
  try {
    const result = await adminClient.query("SELECT 1 FROM pg_database WHERE datname = $1", [dbName]);
    if (result.rowCount === 0) {
      await adminClient.query(`CREATE DATABASE "${dbName}"`);
    }
  } finally {
    await adminClient.end();
  }
}

async function migrateTestDatabase() {
  const migrationPath = path.join(__dirname, "../../migrations/001_init.sql");
  const sql = await fs.readFile(migrationPath, "utf8");
  await pool.query(sql);
}

async function resetTestDatabase() {
  await pool.query("TRUNCATE TABLE cards, relics RESTART IDENTITY CASCADE");
}

async function closeTestDatabase() {
  await pool.end();
}

module.exports = {
  ensureTestDatabase,
  migrateTestDatabase,
  resetTestDatabase,
  closeTestDatabase,
};
