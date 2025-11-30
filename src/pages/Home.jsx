import React, { useState } from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const [query, setQuery] = useState("");
  const [showResult, setShowResult] = useState(false);

  // When user presses Enter or clicks search
  const handleSearch = (value) => {
    setQuery(value);
    setShowResult(true);
  };

  return (
    <div className="page-root">
      <Navbar />

      <main className="hero-section">
        <div className="hero-inner">

          <div className="hero-left">
            <h1 className="hero-title">
              Discover Your <span className="accent">Career Path</span>.
            </h1>

            <p className="hero-sub">
              Explore careers, skills, counselling, and resources to guide you.
            </p>

            {/* SEARCH BAR WITH CALLBACK */}
            <SearchBar onSearch={handleSearch} />

            {/* ---- SEARCH RESULT ---- */}
            {showResult && (
              <div
                style={{
                  marginTop: "18px",
                  background: "white",
                  padding: "14px",
                  borderRadius: "10px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                  width: "300px"
                }}
              >
                <h3 style={{ margin: 0, fontSize: "16px", color: "#06283b" }}>
                  No jobs found
                </h3>
                <p style={{ margin: "4px 0 0", color: "#6b7280", fontSize: "14px" }}>
                  Try searching again later.
                </p>
              </div>
            )}
          </div>

          <div className="hero-right">
            <div className="hero-card">
              <img src="/images/hero-illustration.jpg" alt="Career Illustration" />
            </div>
          </div>

        </div>

        <div className="hero-curve">
          <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="curve-svg">
            <path d="M0,100 C360,180 1080,0 1440,100 L1440 200 L0 200 Z" fill="#ffffff"></path>
          </svg>
        </div>
      </main>
    </div>
  );
}
