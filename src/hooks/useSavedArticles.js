import { useEffect, useState } from "react";
import { storage, getSavedKey } from "../services/storage";

export function useSavedArticles(session) {
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    const email = session?.email;

    if (!email) {
      setSaved([]);
      return;
    }

    const userSaved = storage.read(getSavedKey(email), []);
    setSaved(userSaved);
  }, [session?.email]);

  function saveArticle(article, keyword) {
    const email = session?.email;
    if (!email) return;

    if (saved.some((a) => a.id === article.id)) return;

    const next = [{ ...article, isSaved: true, keyword }, ...saved];

    setSaved(next);
    storage.write(getSavedKey(email), next);
  }

  function removeArticle(article) {
    const email = session?.email;
    if (!email) return;

    const next = saved.filter((a) => a.id !== article.id);
    setSaved(next);
    storage.write(getSavedKey(email), next);
  }

  function toggleSave(article, keyword) {
    const exists = saved.some((a) => a.id === article.id);
    if (exists) {
      removeArticle(article);
    } else {
      saveArticle(article, keyword);
    }
  }

  return {
    saved,
    saveArticle,
    removeArticle,
    toggleSave,
  };
}
