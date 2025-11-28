import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { setUsuarioLogado } from "../utils/Autenticador.js";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !senha) {
      setErro("Por favor, preencha e-mail e senha.");
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
      });

      if (!res.ok) {
        let erroMsg = "Erro ao fazer login.";
        try {
          const data = await res.json();
          if (data.error) erroMsg = data.error;
        } catch {
          // resposta não tinha JSON
        }
        setErro(erroMsg);
        return;
      }

      const usuario = await res.json();
      setUsuarioLogado(usuario);
      setErro("");
      navigate("/perfil");
    } catch (error) {
      console.error("Erro de conexão:", error);
      setErro("Não foi possível conectar ao servidor.");
    }
  };

  const irParaCadastro = () => {
    navigate("/cadastro");
  };

  return (
    <div className="Login">
      <div className="Cabeçalho">
        <img src="/imagens/logo.png" alt="Logo App" className="Logo" />
      </div>

      <div className="Corpo">
        <h1>Login</h1>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="corpo-form">
            <label htmlFor="email">E-mail</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Digite seu e-mail"
            />
          </div>
          <div className="corpo-form">
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Digite sua senha"
            />
          </div>

          {erro && <p className="erro">{erro}</p>}

          <div className="botoes">
            <button type="submit" className="botao">Entrar</button>
            <button type="button" className="botao" onClick={irParaCadastro}>
              Cadastrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;