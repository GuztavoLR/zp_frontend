import React from "react";
import { Link } from "react-router-dom";
import ImgFone from "../../assets/imagens/whatss.png";
import "./HeaderPage.css";

export default function HeaderPage({ nomeOpcao }: { nomeOpcao: string }) {
  const refreshPage = () => (window.location.href = "/");

  const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user_email");
    localStorage.removeItem("user_id");
    localStorage.removeItem("table");
    refreshPage();
  };

  return (
    <header>
      <div className="header-left">
        <Link to="/">{nomeOpcao}</Link>
      </div>
      <div className="header-center">
        <Link
          to="https://wa.me/+5511940580365"
          className="whatss"
          target="_blank"
          rel="noreferrer"
        >
          <img src={ImgFone} alt="WhatsApp logo" />
          <h6>
            <a href="tel:+5511940580365">Central Atendimento</a>
          </h6>
        </Link>
      </div>
      <div className="header-right">
        <Link onClick={logout} to="/">
          <i className="fa-solid fa-arrow-right-from-bracket"></i>
          Logout
        </Link>
      </div>
    </header>
  );
}
