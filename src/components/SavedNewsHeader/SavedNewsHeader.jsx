import "../SavedNews/SavedNews";

export default function SavedNewsHeader({ userName, count, summary }) {
  return (
    <header className="saved__header">
      <p className="saved__breadcrumb">Artigos salvos</p>
      <h1 className="saved__saudation">
        {userName}, você tem {count} artigo{count === 1 ? "" : "s"} salvo
        {count === 1 ? "" : "s"}
      </h1>
      {count > 0 && (
        <p className="saved__keywords">
          Por palavras-chave:{" "}
          <span className="saved__keywords-strong">{summary}</span>
        </p>
      )}
    </header>
  );
}
