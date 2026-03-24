const { spawnSync } = require("child_process");

if (!process.env.DATABASE_URL_TEST) {
  process.env.DATABASE_URL_TEST = "postgres://postgres:postgres@localhost:5432/stsdb_test";
}
process.env.NODE_ENV = "test";

const result = spawnSync(
  process.platform === "win32" ? "npx.cmd" : "npx",
  ["vitest", "run", "src/integration/**/*.test.js", "--maxWorkers", "1"],
  { stdio: "inherit", env: process.env }
);

process.exit(result.status ?? 1);
