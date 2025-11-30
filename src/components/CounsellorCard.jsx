import React from "react";

export default function CounsellorCard({ c, onBook }) {
  const initials = c.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div className="career-card-box">
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        
        <div
          style={{
            width: "55px",
            height: "55px",
            borderRadius: "50%",
            background: "#0b6efd22",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontWeight: "700",
            fontSize: "18px",
            color: "#06283b"
          }}
        >
          {initials}
        </div>

        <div>
          <h3 style={{ margin: 0 }}>{c.name}</h3>
          <p className="career-meta">{c.category}</p>
          <p style={{ fontSize: "14px", margin: "3px 0" }}>
            ⭐ {c.rating}
          </p>
        </div>
      </div>

      <p style={{ marginTop: "10px" }}>{c.experience}</p>

      <button
        className="career-btn"
        style={{ marginTop: "12px" }}
        onClick={() => onBook(c)}
      >
        Book Session
      </button>
    </div>
  );
}
