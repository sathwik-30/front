import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  const submitSearch = () => {
    if (onSearch) onSearch(value);
  };

  return (
    <div className="searchbar">
      <input
        className="search-input"
        placeholder="Search a job, career, or skill..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submitSearch()}
      />

      <button className="search-btn" onClick={submitSearch}>
        Search
      </button>
    </div>
  );
}
