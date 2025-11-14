import NewsCard from "../../components/NewsCard/NewsCard";
import SavedNewsHeader from "../SavedNewsHeader/SavedNewsHeader";

function summarizeKeywords(articles) {
  const counts = new Map();
  for (const a of articles) {
    const key = (a.keyword || a.tag || "Outros").trim();
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  if (sorted.length === 0) return { list: [], summary: "" };

  const names = sorted.map(([k]) => k);
  const [k1, k2, ...rest] = names;
  const summary =
    names.length <= 2
      ? names.join(", ")
      : `${k1}, ${k2} e ${rest.length} ${
          rest.length === 1 ? "outro" : "outras"
        }`;
  return { list: names, summary };
}

export default function SavedNews({
  userName = "Você",
  articles = [],
  onRemove,
}) {
  const count = articles.length;
  const { summary } = summarizeKeywords(articles);

  return (
    <div className="saved__page">
      <SavedNewsHeader userName={userName} count={count} summary={summary} />
      <div className="saved">
        <ul className="saved__grid">
          {articles.map((article) => (
            <NewsCard
              key={article.id}
              article={article}
              variant="saved"
              onRemove={onRemove}
              isLoggedIn={true}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
