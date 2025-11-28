import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, "..", "db", "database.sqlite");
const db = new Database(dbPath);

// Cria tabela se não existir
db.exec(`
  CREATE TABLE IF NOT EXISTS lancamentos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id TEXT,
    categoria TEXT NOT NULL,
    tipo TEXT NOT NULL,   -- 'entrada' ou 'saida'
    valor REAL NOT NULL,
    data TEXT NOT NULL    -- formato yyyy-mm-dd
  );
`);

export default db;
