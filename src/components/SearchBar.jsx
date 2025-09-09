import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [queryType, setQueryType] = useState("title");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(queryType, query);
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <select
        value={queryType}
        onChange={(e) => setQueryType(e.target.value)}
      >
        <option value="title">Title</option>
        <option value="author">Author</option>
        <option value="isbn">ISBN</option>
        <option value="subject">Subject</option>
      </select>
      <input
        type="text"
        placeholder={`Search by ${queryType}...`}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        
      />
      <button type="submit">
        Search
      </button>
    </form>
  );
}
