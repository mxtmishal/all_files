import React from "react";

function SearchBar({ setSearchTerm }) {
  return (
    <input
      type="text"
      placeholder="Search by title or author..."
      onChange={(e) => setSearchTerm(e.target.value)}
      className="search"
    />
  );
}

export default SearchBar;