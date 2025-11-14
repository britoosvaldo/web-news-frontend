import { useEffect, useState } from "react";
import closeIconImage from "../../../images/close-icon.png";

export default function RegisterModal({ onClose, onSubmit, onSwitchToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");

  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const data = {
      name: userName.trim(),
      email: email.trim(),
      password: password.trim(),
    };
    if (!data.name || !data.email || !data.password) {
      alert("Preencha nome, e-mail e senha.");
      return;
    }
    try {
      await onSubmit?.(data);
      onClose();
    } catch (err) {
      alert(err?.message || "Falha no registro.");
    }
  }

  return (
    <div className="register" onClick={handleOverlayClick}>
      <div className="register__container">
        <button
          className="register__close-button"
          type="button"
          onClick={onClose}
        >
          <img
            className="register__close-icon"
            src={closeIconImage}
            alt="Fechar"
          />
        </button>

        <h3 className="register__title">Inscrever-se</h3>

        <form className="register__form" onSubmit={handleSubmit}>
          <fieldset className="register__fieldset">
            <label className="register__label">
              <span className="register__span">E-mail</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Insira e-mail"
                className="register__input"
                autoComplete="email"
              />
            </label>

            <label className="register__label">
              <span className="register__span">Senha</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Insira a senha"
                className="register__input"
                autoComplete="new-password"
              />
            </label>

            <label className="register__label">
              <span className="register__span">Nome de usuário</span>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                required
                placeholder="Insira seu nome de usuário"
                className="register__input"
              />
            </label>
          </fieldset>

          <button className="register__button" type="submit">
            Inscrever-se
          </button>
          <p className="modal__change">
            ou{" "}
            <button
              type="button"
              className="modal__link"
              onClick={onSwitchToLogin}
            >
              Entre
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
