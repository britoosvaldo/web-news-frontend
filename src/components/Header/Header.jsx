// src/components/Header/Header.jsx
import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";
import closeIconImage from "../../images/close-icon.png";
import logOutImage from "../../images/logout.png";

export default function Header({
  onLoginClick,
  isLoggedIn = false,
  userName = "",
  onLogoutClick = () => {},
  isSavedPage = false,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const linkClass = ({ isActive }) =>
    `nav__link${isActive ? " nav__link--active" : ""}`;

  return (
    <header
      className={`header ${isSavedPage ? "header_saved" : ""}`}
      id="header"
    >
      <nav className="nav">
        <p className="nav__logo">NewsExplorer</p>

        <button
          className="nav__burger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "fechar menu" : "abrir menu"}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className="nav__right">
          <NavLink to="/" className={linkClass}>
            Início
          </NavLink>

          {isLoggedIn && (
            <NavLink to="/saved-news" className={linkClass}>
              Artigos salvos
            </NavLink>
          )}

          {!isLoggedIn ? (
            <button className="nav__login" onClick={onLoginClick}>
              Entrar
            </button>
          ) : (
            <button
              className="nav__user-bt"
              onClick={onLogoutClick}
              title="Sair"
            >
              <span className="nav__userName">{userName || "Usuário"}</span>
              <img
                className="nav__logout-icon"
                src={isSavedPage ? "/src/images/logout-black.png" : logOutImage}
                alt="Sair"
              />
            </button>
          )}
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu__panel">
            <div className="mobile-menu__top">
              <span className="mobile-menu__logo">NewsExplorer</span>
              <button
                className="mobile-menu__close"
                onClick={() => setMenuOpen(false)}
              >
                <img src={closeIconImage} alt="Fechar" />
              </button>
            </div>

            <ul className="mobile-menu__list">
              <li>
                <NavLink
                  to="/"
                  className="mobile-menu__link"
                  onClick={() => setMenuOpen(false)}
                >
                  Início
                </NavLink>
              </li>

              {isLoggedIn && (
                <li>
                  <NavLink
                    to="/saved-news"
                    className="mobile-menu__link"
                    onClick={() => setMenuOpen(false)}
                  >
                    Artigos salvos
                  </NavLink>
                </li>
              )}
            </ul>

            {!isLoggedIn ? (
              <button
                className="mobile-menu__btn"
                onClick={() => {
                  setMenuOpen(false);
                  onLoginClick();
                }}
              >
                Entrar
              </button>
            ) : (
              <button
                className="mobile-menu__btn mobile-menu__btn--user"
                onClick={() => {
                  setMenuOpen(false);
                  onLogoutClick();
                }}
                title="Sair"
              >
                <span className="mobile-menu__user">
                  {userName || "Usuário"}
                </span>
                <img
                  className="mobile-menu__logout-icon"
                  src={logOutImage}
                  alt="Ícone de Logout"
                />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
