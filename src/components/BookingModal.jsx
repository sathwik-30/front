import React, { useState } from "react";

export default function BookingModal({ counsellor, onClose }) {
  const [success, setSuccess] = useState(false);

  if (!counsellor) return null;

  const handleConfirm = () => {
    setSuccess(true);

    // auto close after 2 seconds
    setTimeout(() => {
      onClose();
      setSuccess(false);
    }, 2000);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">

        <button className="modal-close" onClick={onClose}>✖</button>

        {/* SUCCESS STATE */}
        {success ? (
          <div style={{ textAlign: "center", padding: "20px" }}>
            <h2 style={{ color: "#0b6efd" }}>Session Booked!</h2>
            <p style={{ color: "#4d5a6a" }}>
              Your session with <strong>{counsellor.name}</strong> is confirmed.
            </p>
            <p style={{ color: "#6b7280" }}>We will contact you soon.</p>
          </div>
        ) : (
          <>
            <h2>Book Session with {counsellor.name}</h2>

            <div className="modal-inputs">
              <label>Your Name</label>
              <input type="text" placeholder="Enter your name" />

              <label>Email</label>
              <input type="email" placeholder="Enter your email" />

              <label>Date</label>
              <input type="date" />
            </div>

            <div className="modal-actions">
              <button className="confirm-btn" onClick={handleConfirm}>
                Confirm
              </button>

              <button className="cancel-btn" onClick={onClose}>
                Cancel
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
