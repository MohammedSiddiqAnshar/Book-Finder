
# BookWorm

Book Finder is a React-based application designed for students like **Alex**, who want an easy and powerful way to search, explore, and manage books using the **Open Library Search API**.

---

## 🚀 Features

- 🔎 **Advanced Search**
  - Search by Title, Author, ISBN, or Subject
  - Filter by Year, Language, and eBook availability

- ⭐ **Reading List**
  - Save books to a personal list
  - Stored in Local Storage (persists after refresh)
  - Shareable Reading List link

- 📊 **Smart Insights**
  - Most common author in results
  - Oldest vs. Newest edition
  - Subject word cloud

- 🎨 **UI/UX Enhancements**
  - Dark mode toggle
  - Grid/List view switch
  - Modern clean design with animations

- 🧑‍🎓 **Student-Focused**
  - Auto-suggest textbooks by subject/ISBN

---

## 🛠️ Tech Stack

- **Framework:** React + Vite
- **Styling:** CSS Modules
- **State Management:** React Hooks & Context
- **Data:** Open Library API (`https://openlibrary.org/search.json`)
- **Custom Hooks:** Local Storage persistence

---

## 📂 Project Structure

```
book-finder/
├── public/
│   └── index.html
├── src/
│   ├── assets/              # Images/icons
│   ├── components/          # Reusable components
│   │   ├── BookCard/
│   │   │   ├── BookCard.jsx
│   │   │   └── BookCard.module.css
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── Filters.jsx
│   │   ├── ReadingList.jsx
│   │   └── Insights.jsx
│   ├── pages/
│   │   └── Home.jsx
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── utils/
│   │   └── api.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md

