import React from "react";

export default function ReadingList({ list, removeFromList, clearList }) {
  return (
    <div className="reading-list">
      <h2 >My Reading List ({list.length})</h2>
      {list.length === 0 ? (
        <p>No books added yet.</p>
      ) : (
        <>
          <ul >
            {list.map((book) => (
              <li
                key={book.key}
                
              >
                <span>{book.title}</span>
                <button
                  onClick={() => removeFromList(book.key)}
                  
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={clearList}
            
          >
            Clear List
          </button>
        </>
      )}
    </div>
  );
}
