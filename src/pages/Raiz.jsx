import React from "react";
import "./Raiz.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Raiz() {
    const navigate = useNavigate();

    const irParaLogin = () => {
        navigate("/login");
    };
    return (
        <div className="container">
            <img src="/imagens/logo.png" alt="Logo App" className="logo" />
            <button type="button" className="button" onClick={irParaLogin}>Entrar</button>

        </div>
    );
}

export default Raiz;


