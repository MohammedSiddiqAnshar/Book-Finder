export async function fetchBooks(type, query) {
  const base = "https://openlibrary.org/search.json";
  const params = new URLSearchParams();
  params.set(type, query);
  params.set("limit", "50");
  const res = await fetch(`${base}?${params.toString()}`);
  const data = await res.json();
  return data.docs || [];
}
