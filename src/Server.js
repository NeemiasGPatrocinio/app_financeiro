import "dotenv/config";
import express from "express";
import cors from "cors";
import db from "./bd.js";

const app = express();
const PORT = process.env.PORT || 3001; // backend separado do frontend (5173)

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// --- Tabelas ---
db.exec(`
  CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    senha TEXT NOT NULL
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS lancamentos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER,
    categoria TEXT NOT NULL,
    tipo TEXT NOT NULL,
    valor REAL NOT NULL,
    data TEXT NOT NULL,
    FOREIGN KEY(usuario_id) REFERENCES usuarios(id)
  );
`);

// --- Rotas de usuários ---
app.post("/api/usuarios", (req, res) => {
  const { nome, email, senha } = req.body;
  if (!nome || !email || !senha) {
    return res.status(400).json({ error: "Todos os campos são obrigatórios" });
  }

  try {
    const stmt = db.prepare("INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)");
    const info = stmt.run(nome, email, senha);
    res.status(201).json({ id: info.lastInsertRowid, nome, email });
  } catch (err) {
    if (err.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return res.status(400).json({ error: "E-mail já cadastrado" });
    }
    console.error(err);
    res.status(500).json({ error: "Erro ao cadastrar usuário" });
  }
});

app.post("/api/login", (req, res) => {
  const { email, senha } = req.body;
  if (!email || !senha) {
    return res.status(400).json({ error: "Email e senha obrigatórios" });
  }

  const stmt = db.prepare("SELECT * FROM usuarios WHERE email = ? AND senha = ?");
  const usuario = stmt.get(email, senha);

  if (!usuario) {
    return res.status(401).json({ error: "Credenciais inválidas" });
  }

  res.json({ id: usuario.id, nome: usuario.nome, email: usuario.email });
});

// --- Rotas de lançamentos ---
app.get("/api/lancamentos/:usuario_id", (req, res) => {
  const usuario_id = Number(req.params.usuario_id);
  const rows = db.prepare("SELECT * FROM lancamentos WHERE usuario_id = ? ORDER BY id DESC").all(usuario_id);
  res.json(rows);
});

app.post("/api/lancamentos", (req, res) => {
  const { usuario_id, categoria, tipo, valor, data } = req.body;
  if (!usuario_id || !categoria || !tipo || typeof valor !== "number" || !data) {
    return res.status(400).json({ error: "Dados inválidos" });
  }

  const stmt = db.prepare(
    "INSERT INTO lancamentos (usuario_id, categoria, tipo, valor, data) VALUES (?, ?, ?, ?, ?)"
  );
  const info = stmt.run(usuario_id, categoria, tipo, valor, data);
  res.status(201).json({ id: info.lastInsertRowid, usuario_id, categoria, tipo, valor, data });
});

app.delete("/api/lancamentos/usuario/:usuario_id", (req, res) => {
  const usuario_id = Number(req.params.usuario_id);
  db.prepare("DELETE FROM lancamentos WHERE usuario_id = ?").run(usuario_id);
  res.json({ ok: true });
});

app.delete("/api/lancamentos/:id", (req, res) => {
  const id = Number(req.params.id);
  const info = db.prepare("DELETE FROM lancamentos WHERE id = ?").run(id);
  res.json({ ok: info.changes > 0 });
});

// --- Inicialização do servidor ---
app.listen(PORT, () => {
  console.log(`Backend rodando em http://localhost:${PORT}`);
});