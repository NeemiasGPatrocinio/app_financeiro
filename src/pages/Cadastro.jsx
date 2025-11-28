import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { cadastrarUsuario } from "../utils/Autenticador"; // já adaptado para chamar o backend
import "./Cadastro.css";

function Cadastro() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await cadastrarUsuario({ nome, email, senha });

    if (!result.ok) {
      alert(result.erro);
      return;
    }

    alert("Cadastro realizado com sucesso!");
    navigate("/login"); // volta para login após cadastro
  };

  return (
    <div className="cadastro-container">
      <h1>Cadastro</h1>
      <form onSubmit={handleSubmit}>
        <label>Nome</label>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Senha</label>
        <input
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        <button type="submit" className="botao-cadastro">Cadastrar</button>
        <button type="button" className="botao-voltar" onClick={() => navigate("/login")}>
          Voltar ao Login
        </button>
      </form>
    </div>
  );
}

export default Cadastro;
