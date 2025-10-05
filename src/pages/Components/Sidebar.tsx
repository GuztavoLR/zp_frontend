import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/imagens/logo+white.png";
import "./Sidebar.css";

export default function Sidebar({ elementoAtivo }: { elementoAtivo: string }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const email = localStorage.getItem("user_email");
  const active = {
    armadors: "",
    dashboard: "",
    admin: "",
    cadastros: "",
    cotacoes: "",
    cotacoes_nac: "",
    bookings: "",
    tracking: "",
    pagamentos: "",
    demandas: "",
    negociacoes: "",
    impulsionar: "",
    upload: "",
    conta: "",
    quotesenginner: "",
  };

  active[elementoAtivo] = "active";

  return (
    <>
      <button
        className="mobile-toggle"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <i className="fa-solid fa-bars"></i>
      </button>
      <div className={`sidebar ${isMenuOpen ? "open" : ""}`}>
        <div className="sidebar-title">
          <img src={logo} alt="Logo Zarpar" />
        </div>
        <div className="menu">
          <ul>
            {(email === "ffleck@gmail.com" ||
              email === "alvaro@karavel.com.br") && (
              <>
                <li className={active.admin}>
                  <img src="/imagens/menu/gear.svg" alt="" />
                  <Link to="/admin">
                    <strong>Painel de Controle</strong>
                  </Link>
                </li>
                <li className={active.cadastros}>
                  <img src="/imagens/menu/impulsionar.svg" alt="" />
                  <Link to="/cadastros">
                    <strong>Cadastros</strong>
                  </Link>
                </li>
              </>
            )}
            {/* Rest of menu items */}
          </ul>
        </div>
      </div>
      {isMenuOpen && (
        <div className="overlay" onClick={() => setIsMenuOpen(false)} />
      )}
    </>
  );
}
