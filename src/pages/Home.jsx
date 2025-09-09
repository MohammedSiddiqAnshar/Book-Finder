import React, { useState, useMemo } from "react";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import BookCard from "../components/BookCard/BookCard";
import ReadingList from "../components/ReadingList";
import Insights from "../components/Insights";
import { fetchBooks } from "../utils/api";
import useLocalStorage from "../hooks/useLocalStorage";

export default function Home() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Filters
  const [yearFrom, setYearFrom] = useState(0);
  const [yearTo, setYearTo] = useState(new Date().getFullYear());
  const [language, setLanguage] = useState("");
  const [ebookOnly, setEbookOnly] = useState(false);

  // Reading list
  const [readingList, setReadingList] = useLocalStorage("readingList", []);

  const handleSearch = async (type, query) => {
    setLoading(true);
    const docs = await fetchBooks(type, query);
    const filtered = docs.filter((d) => {
      const year = d.first_publish_year || 0;
      const langOk = language ? (d.language || []).includes(language) : true;
      const yearOk =
        (!yearFrom || year >= yearFrom) && (!yearTo || year <= yearTo);
      const ebookOk = ebookOnly ? !!d.ia : true;
      return langOk && yearOk && ebookOk;
    });
    setResults(filtered);
    setLoading(false);
  };

  const addToList = (book) => {
    if (!readingList.find((b) => b.key === book.key)) {
      setReadingList([book, ...readingList]);
    }
  };
  const removeFromList = (key) =>
    setReadingList(readingList.filter((b) => b.key !== key));
  const clearList = () => setReadingList([]);

  const insights = useMemo(() => {
    if (!results.length) return null;
    const authorFreq = {};
    const subjectFreq = {};
    let minYear = Infinity,
      maxYear = -Infinity;
    results.forEach((d) => {
      (d.author_name || []).forEach(
        (a) => (authorFreq[a] = (authorFreq[a] || 0) + 1)
      );
      (d.subject || []).forEach(
        (s) => (subjectFreq[s] = (subjectFreq[s] || 0) + 1)
      );
      const y = d.first_publish_year;
      if (y) {
        if (y < minYear) minYear = y;
        if (y > maxYear) maxYear = y;
      }
    });
    return {
      mostAuthor: Object.entries(authorFreq).sort((a, b) => b[1] - a[1])[0],
      oldest: isFinite(minYear) ? minYear : null,
      newest: maxYear > -Infinity ? maxYear : null,
      topSubjects: Object.entries(subjectFreq)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10),
    };
  }, [results]);

  return (
    <div className="p-4">
      <SearchBar onSearch={handleSearch} />
      <Filters
        yearFrom={yearFrom}
        setYearFrom={setYearFrom}
        yearTo={yearTo}
        setYearTo={setYearTo}
        language={language}
        setLanguage={setLanguage}
        ebookOnly={ebookOnly}
        setEbookOnly={setEbookOnly}
      />

      {loading && <p>Loading...</p>}
      <div className="grid gap-4 mt-4">
        {results.map((book) => (
          <BookCard key={book.key} book={book} onAdd={addToList} />
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <ReadingList
          list={readingList}
          removeFromList={removeFromList}
          clearList={clearList}
        />
        <Insights insights={insights} />
      </div>
    </div>
  );
}
