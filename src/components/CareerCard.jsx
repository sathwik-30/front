import React from "react";
import { Link } from "react-router-dom";

export default function CareerCard({ id, title, category, salary, description, skills }) {
  return (
    <div className="career-card-box">
      <h3>{title}</h3>

      <p className="career-meta">
        {category} • {salary}
      </p>

      <p className="career-desc">{description}</p>

      <div className="career-skills">
        {skills.map((s, i) => (
          <span key={i} className="skill-tag">{s}</span>
        ))}
      </div>

      <Link to={`/career/${id}`} className="career-btn">
        Explore Path
      </Link>
    </div>
  );
}
