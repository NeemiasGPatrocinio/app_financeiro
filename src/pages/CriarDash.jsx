import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUsuarioLogado } from "../utils/Autenticador"; // agora usamos o usuário logado
import "./CriarDash.css";

function CriarDash() {
  const navigate = useNavigate();
  const [categorias, setCategorias] = useState({
    salario: false,
    boletos: false,
    cartoes: false,
    agua: false,
    luz: false,
    internet: false,
    celular: false,
    lazer: false,
    transporte: false,
    outros: false,
  });
  const [tipo, setTipo] = useState("entrada");
  const [valor, setValor] = useState("");

  const handleCheckboxChange = (e) => {
    const { name } = e.target;
    const novaSelecao = Object.keys(categorias).reduce((acc, cat) => {
      acc[cat] = cat === name;
      return acc;
    }, {});
    setCategorias(novaSelecao);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const usuario = getUsuarioLogado();
    if (!usuario) {
      alert("Você precisa estar logado para criar lançamentos.");
      navigate("/login");
      return;
    }

    const categoriaSelecionada = Object.keys(categorias).find((c) => categorias[c]);
    if (!categoriaSelecionada) {
      alert("Selecione uma categoria!");
      return;
    }

    const valorNumero = Number(valor);
    if (!valorNumero || valorNumero <= 0) {
      alert("Digite um valor válido!");
      return;
    }

    const dataISO = new Date().toISOString().slice(0, 10);

    const novoLancamento = {
      usuario_id: usuario.id, // agora vinculado ao usuário logado
      categoria: categoriaSelecionada,
      tipo,
      valor: valorNumero, // sempre positivo, backend usa 'tipo' para diferenciar
      data: dataISO,
    };

    try {
      await fetch("http://localhost:3001/api/lancamentos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novoLancamento),
      });

      navigate("/perfil");
    } catch (error) {
      console.error("Erro ao salvar lançamento:", error);
      alert("Não foi possível salvar o lançamento.");
    }
  };

  return (
    <div className="criar-dashboard-container">
      <h1>Criar Lançamento</h1>
      <form onSubmit={handleSubmit}>
        <div className="categorias card">
          <h3>Selecione Categoria</h3>
          {Object.keys(categorias).map((cat) => (
            <label key={cat} className="checkbox-label">
              <input
                type="checkbox"
                name={cat}
                checked={categorias[cat]}
                onChange={handleCheckboxChange}
              />
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </label>
          ))}
        </div>

        <div className="tipo card">
          <h3>Tipo de Lançamento</h3>
          <label>
            <input
              type="radio"
              name="tipo"
              value="entrada"
              checked={tipo === "entrada"}
              onChange={(e) => setTipo(e.target.value)}
            />
            Entrada (+)
          </label>
          <label>
            <input
              type="radio"
              name="tipo"
              value="saida"
              checked={tipo === "saida"}
              onChange={(e) => setTipo(e.target.value)}
            />
            Saída (-)
          </label>
        </div>

        <div className="valor card">
          <h3>Valor</h3>
          <input
            type="number"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            required
            placeholder="Digite o valor"
          />
        </div>

        <button type="submit" className="botao-salvar">Salvar Dashboard</button>
        <button type="button" className="botao-salvar" onClick={() => navigate("/perfil")}>
          Voltar
        </button>
      </form>
    </div>
  );
}

export default CriarDash;