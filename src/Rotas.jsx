import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Raiz from "./pages/Raiz";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Perfil from "./pages/Perfil";
import CriarDash from "./pages/CriarDash";



function Rotas() {
  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Raiz />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/criardash" element={<CriarDash />} />
      </Routes>
    </BrowserRouter>

  )
}
export default Rotas

