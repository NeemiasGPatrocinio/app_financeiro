import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { getUsuarioLogado } from "../utils/Autenticador"; // sessão do usuário
import "./Perfil.css";

ChartJS.register(ArcElement, Tooltip, Legend);

function Perfil() {
  const navigate = useNavigate();
  const [lancamentos, setLancamentos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const u = getUsuarioLogado();
    if (!u) {
      navigate("/login");
      return;
    }
    setUsuario(u);

    const carregar = async () => {
      try {
        setCarregando(true);
        setErro("");

        const res = await fetch(`http://localhost:3001/api/lancamentos/${u.id}`);
        if (!res.ok) {
          throw new Error("Falha ao buscar lançamentos.");
        }

        const json = await res.json();
        setLancamentos(json);
      } catch (e) {
        console.error("Erro ao buscar lançamentos:", e);
        setErro("Não foi possível carregar seus lançamentos.");
        setLancamentos([]);
      } finally {
        setCarregando(false);
      }
    };

    carregar();
  }, [navigate]);

  const handleExcluirTudo = async () => {
    try {
      if (!usuario) {
        navigate("/login");
        return;
      }

      await fetch(`http://localhost:3001/api/lancamentos/usuario/${usuario.id}`, {
        method: "DELETE",
      });

      setLancamentos([]);
    } catch (e) {
      console.error("Erro ao excluir lançamentos:", e);
      setErro("Não foi possível excluir seus lançamentos.");
    }
  };

  const totaisPorCategoria = lancamentos.reduce((acc, lanc) => {
    const valor = Number(lanc.valor) || 0;
    const key = lanc.categoria || "Outros";
    acc[key] = (acc[key] || 0) + valor;
    return acc;
  }, {});

  const totalEntradas = lancamentos
    .filter((l) => l.tipo === "entrada")
    .reduce((acc, l) => acc + (Number(l.valor) || 0), 0);

  const totalSaidas = lancamentos
    .filter((l) => l.tipo === "saida")
    .reduce((acc, l) => acc + (Number(l.valor) || 0), 0);

  const saldoFinal = totalEntradas - totalSaidas;

  const data = {
    labels: Object.keys(totaisPorCategoria),
    datasets: [
      {
        data: Object.values(totaisPorCategoria).map((v) => Math.abs(Number(v)) || 0),
        backgroundColor: [
          "rgba(54, 162, 235, 0.6)",
          "rgba(255, 99, 132, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(75, 192, 192, 0.6)",
          "rgba(153, 102, 255, 0.6)",
          "rgba(255, 159, 64, 0.6)",
          "rgba(199, 199, 199, 0.6)",
        ],
        borderColor: "#fff",
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="perfil-container">
      <h1>Meu Perfil</h1>

      {usuario && (
        <div className="usuario-info">
          <p><strong>Nome:</strong> {usuario.nome}</p>
          <p><strong>Email:</strong> {usuario.email}</p>
        </div>
      )}

      <div className="dashboard">
        <h2>Resumo Financeiro</h2>

        {carregando && <p>Carregando...</p>}
        {erro && <p className="erro">{erro}</p>}

        {!carregando && !erro && (
          <>
            {lancamentos.length === 0 ? (
              <p>Nenhum lançamento registrado ainda.</p>
            ) : (
              <>
                <Pie data={data} />
                <div className="resumo">
                  <p className="entrada">
                    ✅ <strong>Total de Entradas:</strong> R$ {totalEntradas.toFixed(2)}
                  </p>
                  <p className="saida">
                    ❌ <strong>Total de Saídas:</strong> R$ {totalSaidas.toFixed(2)}
                  </p>
                  <p className={saldoFinal >= 0 ? "saldo positivo" : "saldo negativo"}>
                    {saldoFinal >= 0 ? "🟢" : "⚠️"} <strong>Saldo Final:</strong> R$ {saldoFinal.toFixed(2)}
                  </p>
                </div>
              </>
            )}
          </>
        )}
      </div>

      <div className="acoes">
        <button className="botao-criar" onClick={() => navigate("/criardash")}>
          Novo Lançamento
        </button>
        <button className="botao-excluir" onClick={handleExcluirTudo}>
          Excluir
        </button>
      </div>
    </div>
  );
}

export default Perfil;