import { useState } from "react";
import { searchArticles } from "../utils/newsApi";

export function useSearch({ pageSize = 3 } = {}) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [articles, setArticles] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function doSearch(term, nextPage = 1) {
    setLoading(true);
    try {
      const { items, hasMore: more } = await searchArticles({
        q: term,
        page: nextPage,
        pageSize,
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
    if (!query) return;
    await doSearch(query, page + 1);
  }

  return {
    query,
    articles,
    hasMore,
    loading,
    searched,
    handleSearch,
    handleLoadMore,
  };
}
