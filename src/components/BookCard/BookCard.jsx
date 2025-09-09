import React from "react";
import styles from "./BookCard.module.css";

export default function BookCard({ book, onAdd }) {
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "https://via.placeholder.com/150x220?text=No+Cover";

  return (
    <div className={styles.card}>
      <img src={coverUrl} alt={book.title} className={styles.cover} />
      <div className={styles.info}>
        <h3>{book.title}</h3>
        <p>{(book.author_name || []).join(", ")}</p>
        <p className={styles.year}>
          {book.first_publish_year || "Unknown year"}
        </p>
        <button onClick={() => onAdd(book)} className={styles.addBtn}>
          Add to Reading List
        </button>
      </div>
    </div>
  );
}
