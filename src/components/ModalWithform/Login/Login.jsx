import { useEffect, useState } from "react";
import closeIconImage from "../../../images/close-icon.png";

export default function LoginModal({ onClose, onSubmit, onSwitchToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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
      email: email.trim(),
      password: password.trim(),
    };
    if (!data.email || !data.password) {
      alert("Preencha e-mail e senha.");
      return;
    }
    try {
      await onSubmit?.(data);
      onClose();
    } catch (err) {
      alert(err?.message || "Falha no login.");
    }
  }

  return (
    <div className="login" onClick={handleOverlayClick}>
      <div className="login__container">
        <button className="login__close-button" type="button" onClick={onClose}>
          <img
            className="login__close-icon"
            src={closeIconImage}
            alt="Fechar"
          />
        </button>

        <h3 className="login__title">Entrar</h3>

        <form className="login__form" onSubmit={handleSubmit} noValidate>
          <fieldset className="login__fieldset">
            <label className="login__label">
              <span className="login__span">E-mail</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Insira e-mail"
                className="login__input"
                autoComplete="email"
              />
            </label>

            <label className="login__label">
              <span className="login__span">Senha</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="insira a senha"
                className="login__input"
                autoComplete="current-password"
              />
            </label>
          </fieldset>

          <button className="login__button" type="submit">
            Entrar
          </button>

          <p className="modal__change">
            ou{" "}
            <button
              type="button"
              className="modal__link"
              onClick={onSwitchToRegister}
            >
              Inscreva-se
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
