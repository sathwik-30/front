import React from "react";
import Navbar from "../components/Navbar";
import { resources } from "../services/resourcesData";
import ResourceCard from "../components/ResourceCard";

export default function Resources() {
  return (
    <div className="page-root">
      <Navbar />

      <div className="container" style={{ marginTop: "40px" }}>
        <h1 className="page-title">Study Resources & Notes</h1>

        <div className="career-grid">
          {resources.map((r) => (
            <ResourceCard key={r.id} r={r} />
          ))}
        </div>
      </div>
    </div>
  );
}
