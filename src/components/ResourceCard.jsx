import React from "react";

export default function ResourceCard({ r }) {
  return (
    <div className="career-card-box">
      <h3>{r.title}</h3>

      <p className="career-desc">{r.description}</p>

      <a
        href={r.link}
        target="_blank"
        rel="noopener noreferrer"
        className="career-btn"
        style={{ marginTop: "10px", display: "inline-block" }}
      >
        Open Resource
      </a>
    </div>
  );
}
