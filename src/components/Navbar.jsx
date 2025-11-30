import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [popup, setPopup] = useState(null);

  return (
    <div className="topbar">
      <div className="topbar-inner">

        {/* Brand */}
        <div className="brand">
          <div className="brand-logo">CG</div>
          <span className="brand-text">CareerGuide</span>
        </div>

        {/* Menu */}
        <div className="menu">
          <ul>
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/careerpaths">Career Paths</Link></li>
            <li><Link to="/counsellors">Counsellors</Link></li>
            <li><Link to="/resources">Resources</Link></li>
          </ul>
        </div>

        {/* Right Buttons */}
        <div className="actions">

          {/* SAVED JOBS */}
          <button
            className="btn ghost"
            onClick={() => setPopup(popup === "saved" ? null : "saved")}
          >
            Saved Jobs
          </button>

          {/* SEARCH JOBS */}
          <button
            className="btn primary"
            onClick={() => setPopup(popup === "search" ? null : "search")}
          >
            Search Jobs
          </button>

          {/* LOGOUT BUTTON */}
          <button
            className="btn ghost"
            style={{ marginLeft: "8px" }}
            onClick={() => {
              setPopup(null);      // close any popups
              window.location.href = "/"; // redirect to login
            }}
          >
            Logout
          </button>

        </div>
      </div>

      {/* JOB POPUP */}
      {popup && (
        <div className="job-popup">
          <div className="job-popup-content">
            <button className="close-btn" onClick={() => setPopup(null)}>✖</button>

            {popup === "saved" && (
              <>
                <h3>No Saved Jobs</h3>
                <p>You haven't saved any jobs yet.</p>
              </>
            )}

            {popup === "search" && (
              <>
                <h3>No Jobs Found</h3>
                <p>Try again later.</p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
