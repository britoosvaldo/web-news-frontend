// src/components/NewsCard/NewsCard.jsx
import { useEffect, useState } from "react";
import bmNormal from "../../images/bookmark.png";
import bmHover from "../../images/bookmark-hover.png";
import bmActive from "../../images/bookmark-active.png";
import trash from "../../images/trash.png";

function formatDate(iso) {
  try {
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function NewsCard({
  article,
  isLoggedIn,
  onToggleSave,
  onRemove,
  variant = "search",
}) {
  const {
    image,
    title,
    description,
    author,
    publishedAt,
    url,
    isSaved,
    keyword,
    tag,
    searchTerm,
    source,
  } = article;

  const keyLabel = (keyword || tag || searchTerm || "").trim();

  const [hovered, setHovered] = useState(false);
  const [saved, setSaved] = useState(!!isSaved);
  const [showTip, setShowTip] = useState(false);

  useEffect(() => {
    if (variant === "search") setSaved(!!isSaved);
  }, [isSaved, variant]);

  function handleImgError(e) {
    e.currentTarget.src = "/images/placeholder-600x400.jpg";
  }

  function handleSearchSaveClick(e) {
    e.stopPropagation();
    if (!isLoggedIn) {
      setShowTip(true);
      setTimeout(() => setShowTip(false), 1800);
      return;
    }
    const next = !saved;
    setSaved(next);
    onToggleSave?.(article, next);
  }

  function handleSavedRemoveClick(e) {
    e.stopPropagation();
    onRemove?.(article);
  }

  const iconSrc =
    variant === "saved"
      ? bmActive
      : saved
      ? bmActive
      : hovered
      ? bmHover
      : bmNormal;

  const ariaPressed = variant === "saved" ? true : saved;

  return (
    <li className="card">
      {variant === "saved" && keyLabel && (
        <span className="card__chip">{keyLabel}</span>
      )}

      {variant === "saved" ? (
        <>
          <button
            className="card__remove"
            type="button"
            aria-label="Remover dos salvos"
            onClick={handleSavedRemoveClick}
            onMouseEnter={() => setShowTip(true)}
            onMouseLeave={() => setShowTip(false)}
          >
            <img src={trash} alt="Remover" className="card__remove-icon" />
          </button>

          <span
            className={`card__tooltip ${showTip ? "is-visible" : ""}`}
            role="tooltip"
          >
            Remover dos salvos
          </span>
        </>
      ) : (
        <button
          className="card__save"
          type="button"
          aria-pressed={ariaPressed}
          aria-label={saved ? "Remover dos salvos" : "Salvar artigo"}
          title={
            !isLoggedIn
              ? "Faça o login para salvar os artigos."
              : saved
              ? "Remover dos salvos"
              : "Salvar artigo"
          }
          onClick={handleSearchSaveClick}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <img className="card__icon" src={iconSrc} alt="" />
          {!isLoggedIn && showTip && (
            <span className="card__tip">
              Faça o login para salvar os artigos.
            </span>
          )}
        </button>
      )}

      {image && (
        <img
          className="card__image"
          src={image}
          alt={title || "Imagem da notícia"}
          onError={handleImgError}
        />
      )}

      <div className="card__description">
        <p className="card__date">{formatDate(publishedAt)}</p>
        <h3 className="card__title">
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="card__link"
            >
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        <p className="card__subtitle">{description}</p>
      </div>

      <p className="card__author">
        {source?.name || author || "Autor desconhecido"}
      </p>
    </li>
  );
}
