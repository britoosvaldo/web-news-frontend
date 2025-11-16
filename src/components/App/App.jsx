import { useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./App.css";
import Header from "../Header/Header";
import Main from "../Main/Main";
import SearchForm from "../SearchForm/SearchForm";
import About from "../About/About";
import Footer from "../Footer/Footer";
import LoginModal from "../ModalWithform/Login/Login";
import RegisterModal from "../ModalWithform/Register/Register";
import SuccessModal from "../ModalWithform/Success/Success";
import Navigation from "../Navigation/Navigation";
import SavedNews from "../SavedNews/SavedNews";
import Preloader from "../Preloader/Preloader";

import { useAuth } from "../../hooks/useAuth";
import { useSearch } from "../../hooks/useSearch";
import { useSavedArticles } from "../../hooks/useSavedArticles";

export default function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const { session, isLoggedIn, register, login, logout } = useAuth();
  const {
    query,
    articles,
    hasMore,
    loading,
    searched,
    handleSearch,
    handleLoadMore,
  } = useSearch({ pageSize: 3 });

  const { saved, removeArticle, toggleSave } = useSavedArticles(session);

  const location = useLocation();
  const isHome = location.pathname === "/";
  const isSavedPage = location.pathname === "/saved-news";

  function handleLogout() {
    logout();
  }

  async function handleRegisterSubmit(data) {
    const result = await register(data);

    if (!result.ok) {
      if (result.error === "EMAIL_EXISTS") {
        alert("Este e-mail já está cadastrado.");
      } else {
        alert("Erro ao cadastrar. Tente novamente.");
      }
      return;
    }

    setIsRegisterOpen(false);
    setIsSuccessOpen(true);
  }

  async function handleLoginSubmit(data) {
    const result = await login(data);

    if (!result.ok) {
      if (result.error === "INVALID_CREDENTIALS") {
        alert("E-mail ou senha inválidos.");
      } else {
        alert("Erro ao entrar. Tente novamente.");
      }
      return;
    }

    setIsLoginOpen(false);
  }

  function handleGoToLoginFromSuccess() {
    setIsSuccessOpen(false);
    setIsLoginOpen(true);
  }

  return (
    <>
      <div className={`page ${isSavedPage ? "saved" : ""}`}>
        <Header
          onLoginClick={() => setIsLoginOpen(true)}
          isLoggedIn={isLoggedIn}
          userName={session?.name || ""}
          onLogoutClick={handleLogout}
          isSavedPage={isSavedPage}
        />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Main />
                <SearchForm onSearch={handleSearch} />
              </>
            }
          />
          <Route
            path="/saved-news"
            element={
              isLoggedIn ? (
                <SavedNews
                  userName={session?.name || "Você"}
                  articles={saved}
                  onRemove={removeArticle}
                />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      {isHome && (
        <>
          {loading && <Preloader />}
          {!loading && searched && articles.length === 0 && (
            <Preloader notFound />
          )}
          {!loading && articles.length > 0 && (
            <Navigation
              articles={articles}
              onToggleSave={(article) => toggleSave(article, query)}
              savedIds={new Set(saved.map((a) => a.id))}
              isLoggedIn={isLoggedIn}
              hasMore={hasMore}
              onLoadMore={handleLoadMore}
            />
          )}
        </>
      )}

      {isHome && <About />}
      <Footer />

      {isLoginOpen && (
        <LoginModal
          onClose={() => setIsLoginOpen(false)}
          onSubmit={handleLoginSubmit}
          onSwitchToRegister={() => {
            setIsLoginOpen(false);
            setIsRegisterOpen(true);
          }}
        />
      )}

      {isRegisterOpen && (
        <RegisterModal
          onClose={() => setIsRegisterOpen(false)}
          onSubmit={handleRegisterSubmit}
          onSwitchToLogin={() => {
            setIsRegisterOpen(false);
            setIsLoginOpen(true);
          }}
        />
      )}

      {isSuccessOpen && (
        <SuccessModal
          onClose={() => setIsSuccessOpen(false)}
          onGoToLogin={handleGoToLoginFromSuccess}
          title="Cadastro concluído com sucesso!"
          linkLabel="Entrar"
        />
      )}
    </>
  );
}
