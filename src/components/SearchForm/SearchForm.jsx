import { useState } from "react";

export default function SearchForm({ onSearch }) {
  const [term, setTerm] = useState("");

  function handleClick() {
    const q = term.trim();
    if (!q) return;
    onSearch?.(q);
  }

  return (
    <div className="search">
      <input
        type="text"
        className="search__input"
        placeholder="Inserir Tema"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
      />
      <input
        type="button"
        className="search__bt"
        value="Procurar"
        onClick={handleClick}
      />
    </div>
  );
}
