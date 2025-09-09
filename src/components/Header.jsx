import React from "react";

export default function Header({ darkMode, toggleDarkMode }) {
  return (
    <header className="header">
      <h1 >BookWorm</h1>
      <button
        onClick={toggleDarkMode}
        
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </header>
  );
}

