import NewsCard from "../NewsCard/NewsCard";

export default function Navigation({
  articles = [],
  isLoggedIn = false,
  savedIds = new Set(),
  onToggleSave,
  hasMore = false,
  onLoadMore,
}) {
  if (!articles.length) return null;

  return (
    <div className="navigation">
      <h2 className="navigation__title">Procurar resultados</h2>

      <ul className="navigation__grid">
        {articles.map((a) => (
          <NewsCard
            key={a.id}
            article={{ ...a, isSaved: savedIds.has(a.id) }}
            isLoggedIn={isLoggedIn}
            onToggleSave={onToggleSave}
          />
        ))}
      </ul>

      {hasMore && (
        <button className="navigation__button" onClick={onLoadMore}>
          Mostrar mais
        </button>
      )}
    </div>
  );
}
