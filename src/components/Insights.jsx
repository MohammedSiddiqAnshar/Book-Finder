import React from "react";

export default function Insights({ insights }) {
  if (!insights) return null;

  return (
    <div className="insights">
      <h2>Smart Insights</h2>
      <p>
        Most common author:{" "}
        <strong>{insights.mostAuthor?.name || "—"}</strong> (
        {insights.mostAuthor?.count || 0})
      </p>
      <p>Oldest edition: {insights.oldest || "—"}</p>
      <p>Newest edition: {insights.newest || "—"}</p>
      <div className="insights">
        <h3>Top Subjects</h3>
        <ul >
          {insights.topSubjects?.map(([s, c]) => (
            <li key={s}>
              {s} ({c})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
