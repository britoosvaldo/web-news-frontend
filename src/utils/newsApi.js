const BASE_URL = "https://newsapi.org/v2";
const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

function normalizeArticle(a) {
  const image = a.urlToImage || "";
  const author = a.author?.trim?.() || a.source?.name || "";
  return {
    id: `${a.source?.id || "src"}-${a.publishedAt || Date.now()}-${(
      a.title || ""
    ).slice(0, 20)}`,
    source: { name: a.source?.name || "Fonte desconhecida" },
    title: a.title || "(Sem título)",
    publishedAt: a.publishedAt || "",
    description: a.description || "",
    urlToImage: image,
    image,
    url: a.url || "#",
    author,
  };
}

export async function searchArticles({ q, page = 1, pageSize = 3 }) {
  const term = (q || "").trim();
  if (term.length < 2) {
    return { items: [], totalResults: 0, page: 1, pageSize, hasMore: false };
  }

  const url = new URL(`${BASE_URL}/everything`);
  url.searchParams.set("q", term);
  url.searchParams.set("searchIn", "title,description,content");
  url.searchParams.set("language", "pt");
  url.searchParams.set("sortBy", "publishedAt");
  url.searchParams.set("page", String(page));
  url.searchParams.set("pageSize", String(pageSize));
  url.searchParams.set("apiKey", API_KEY);

  if (term.split(/\s+/).length <= 3) {
    url.searchParams.set("qInTitle", term);
  }

  const res = await fetch(url.toString());
  if (!res.ok) {
    let msg = `Erro HTTP ${res.status}`;
    try {
      const body = await res.json();
      if (body?.message) msg = body.message;
    } catch {}
    throw new Error(msg);
  }

  const data = await res.json();
  const items = (data.articles || []).map(normalizeArticle);
  const total = data.totalResults || 0;
  const hasMore = page * pageSize < total;
  return { items, totalResults: total, page, pageSize, hasMore };
}
