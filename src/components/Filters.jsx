import React from "react";

export default function Filters({
  yearFrom,
  setYearFrom,
  yearTo,
  setYearTo,
  language,
  setLanguage,
  ebookOnly,
  setEbookOnly,
}) {
  return (
    <div className="filters">
      <div>
        Year:
        <input
          type="number"
          value={yearFrom}
          onChange={(e) => setYearFrom(Number(e.target.value))}
          className="border p-1 mx-1 w-20"
        />
        to
        <input
          type="number"
          value={yearTo}
          onChange={(e) => setYearTo(Number(e.target.value))}
          className="border p-1 mx-1 w-20"
        />
      </div>
      <div>
        Language:
        <input
          type="text"
          placeholder="eng"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="border p-1 mx-1 w-20"
        />
      </div>
      <label>
        <input
          type="checkbox"
          checked={ebookOnly}
          onChange={(e) => setEbookOnly(e.target.checked)}
          className="mx-1"
        />
        eBook only
      </label>
    </div>
  );
}
