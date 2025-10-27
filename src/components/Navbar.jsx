import React from "react";
import { NavLink } from "react-router-dom";

/* Navbar simples com destaque de rota ativa */
export default function Navbar() {
  return (
    <header className="navbar" role="navigation" aria-label="principal">
      <div className="brand">Portal de Viagens</div>
      <nav className="nav-links" role="menubar" aria-label="links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
          Início
        </NavLink>
        <NavLink to="/paris" className={({ isActive }) => (isActive ? "active" : "")}>
          Paris
        </NavLink>
        <NavLink to="/tokyo" className={({ isActive }) => (isActive ? "active" : "")}>
          Tóquio
        </NavLink>
        <NavLink to="/newyork" className={({ isActive }) => (isActive ? "active" : "")}>
          Nova York
        </NavLink>
        <NavLink to="/rio" className={({ isActive }) => (isActive ? "active" : "")}>
          Rio
        </NavLink>
        <NavLink to="/cairo" className={({ isActive }) => (isActive ? "active" : "")}>
          Cairo
        </NavLink>
        <NavLink to="/contato" className={({ isActive }) => (isActive ? "active" : "")}>
          Contato
        </NavLink>
      </nav>
    </header>
  );
}