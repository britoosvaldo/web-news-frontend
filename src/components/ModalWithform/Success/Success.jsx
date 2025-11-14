import { useEffect } from "react";
import closeIconImage from "../../../images/close-icon.png";

export default function SuccessModal({
  onClose,
  onGoToLogin,
  title = "Cadastro concluído com sucesso!",
  linkLabel = "Entrar",
}) {
  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape") onClose?.();
    }
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) onClose?.();
  }

  return (
    <div className="success" onClick={handleOverlayClick}>
      <div className="success__container">
        <button
          className="success__close-button"
          type="button"
          onClick={onClose}
          aria-label="Fechar"
        >
          <img
            className="success__close-icon"
            src={closeIconImage}
            alt="Fechar"
          />
        </button>

        <h3 className="success__title">{title}</h3>

        <button
          type="button"
          className="success__link-bt"
          onClick={onGoToLogin}
        >
          {linkLabel}
        </button>
      </div>
    </div>
  );
}
