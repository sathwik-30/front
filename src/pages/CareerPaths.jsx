import React from "react";
import Navbar from "../components/Navbar";
import { careers } from "../services/mockData";
import CareerCard from "../components/CareerCard";

export default function CareerPaths() {
  return (
    <div className="page-root">
      <Navbar />

      <h1 className="page-title" style={{ textAlign: "center", marginTop: "30px" }}>
        All Career Paths
      </h1>

      <div className="career-grid">
        {careers.map((c) => (
          <CareerCard key={c.id} {...c} />
        ))}
      </div>
    </div>
  );
}
