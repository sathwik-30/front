import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { counsellors } from "../services/counsellorsData";
import CounsellorCard from "../components/CounsellorCard";
import BookingModal from "../components/BookingModal";

export default function Counsellors() {
  const [active, setActive] = useState(null);

  return (
    <div className="page-root">
      <Navbar />

      <div className="container" style={{ marginTop: "40px" }}>
        <h1 className="page-title">Meet Our Counsellors</h1>

        <div className="career-grid">
          {counsellors.map((c) => (
            <CounsellorCard key={c.id} c={c} onBook={setActive} />
          ))}
        </div>
      </div>

      <BookingModal counsellor={active} onClose={() => setActive(null)} />
    </div>
  );
}
