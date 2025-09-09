import React, { useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import "./index.css"; // make sure your CSS file is imported

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <Header
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode((d) => !d)}
      />
      
      <div className="container">
        <Home />
      </div>
    </div>
  );
}

export default App;
