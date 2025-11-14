// src/components/App/App.jsx
import { useState, useEffect } from "react";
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
import { searchArticles } from "../../utils/newsApi";

const USERS_KEY = "nx_users";
const SESSION_KEY = "nx_session";
const SAVED_KEY = "nx_saved";

const read = (key, defaultValue) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? defaultValue;
  } catch {
    return defaultValue;
  }
};
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const getSavedKey = (email) => `${SAVED_KEY}:${email || "guest"}`;

export default function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const [session, setSession] = useState(read(SESSION_KEY, null));
  const [saved, setSaved] = useState([]);
  const isLoggedIn = !!session;

  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [articles, setArticles] = useState([]);
  const [hasMore, setHasMore] = useState(false);

  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/";
  const isSavedPage = location.pathname === "/saved-news";

  useEffect(() => {
    const email = session?.email || null;
    const userSaved = read(getSavedKey(email), []);
    setSaved(userSaved);
  }, [session?.email]);

  async function doSearch(term, nextPage = 1) {
    setLoading(true);
    try {
      const { items, hasMore: more } = await searchArticles({
        q: term,
        page: nextPage,
        pageSize: 3,
      });

      setArticles(nextPage === 1 ? items : (prev) => [...prev, ...items]);
      setHasMore(more);
      setPage(nextPage);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch(term) {
    const trimmedTerm = term.trim();
    if (!trimmedTerm) return;

    setQuery(trimmedTerm);
    setArticles([]);
    setHasMore(false);
    setPage(1);

    await doSearch(trimmedTerm, 1);
  }

  async function handleLoadMore() {
    await doSearch(query, page + 1);
  }

  function saveArticle(article) {
    const email = session?.email || null;
    if (saved.some((a) => a.id === article.id)) return;
    const next = [{ ...article, isSaved: true, keyword: query }, ...saved];
    setSaved(next);
    write(getSavedKey(email), next);
  }
  function removeArticle(article) {
    const email = session?.email || null;
    const next = saved.filter((a) => a.id !== article.id);
    setSaved(next);
    write(getSavedKey(email), next);
  }
  function handleToggleSave(article) {
    (saved.some((a) => a.id === article.id) ? removeArticle : saveArticle)(
      article
    );
  }

  async function handleRegisterSubmit({ name, email, password }) {
    const users = read(USERS_KEY, []);
    if (users.some((u) => u.email === email)) {
      alert("Este e-mail já está cadastrado.");
      return;
    }
    const nextUsers = [...users, { name, email, password }];
    write(USERS_KEY, nextUsers);
    setIsRegisterOpen(false);
    setIsSuccessOpen(true);
  }

  async function handleLoginSubmit({ email, password }) {
    const users = read(USERS_KEY, []);
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      alert("E-mail ou senha inválidos.");
      return;
    }

    const nextSession = { name: user.name, email: user.email };
    setSession(nextSession);
    write(SESSION_KEY, nextSession);

    const userSaved = read(getSavedKey(user.email), []);
    setSaved(userSaved);
  }

  function handleGoToLoginFromSuccess() {
    setIsSuccessOpen(false);
    setIsLoginOpen(true);
  }

  function handleLogout() {
    setSession(null);
    localStorage.removeItem(SESSION_KEY);
    setSaved([]);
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
              onToggleSave={handleToggleSave}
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
          onSubmit={async (data) => {
            await handleLoginSubmit(data);
            setIsLoginOpen(false);
          }}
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
