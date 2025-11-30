import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { careers } from "../services/mockData";

export default function CareerDetail() {
  const { id } = useParams();
  const career = careers.find((c) => c.id === id);

  if (!career) return <h1>Career not found</h1>;

  return (
    <div className="page-root">
      <Navbar />

      <div className="container" style={{ marginTop: "40px" }}>
        <h1 className="page-title">{career.title}</h1>
        <p style={{ color: "#6b7280" }}>{career.category} • {career.salary}</p>

        {/* 2 Box Layout */}
        <div className="detail-grid">

          {/* LEFT BOX */}
          <div className="detail-card">
            <h3>About this Career</h3>
            <p>{career.description}</p>
            <h3>Required Skills</h3>
            {career.skills.map((s, i) => (
              <span key={i} className="skill-tag">{s}</span>
            ))}
          </div>

          {/* RIGHT BOX */}
          <div className="detail-card">
            <h3>Career Path Explanation</h3>
            <p
              style={{ whiteSpace: "pre-line", lineHeight: "1.6" }}
            >
              {career.explanation}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
