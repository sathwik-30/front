import React from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    nav("/home");
  };

  return (
    <div className="auth-page career-auth-bg">
      <div className="auth-card">
        <h2 className="auth-title">Welcome to CareerGuide</h2>
        <p className="auth-subtitle">Login to explore your future</p>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            className="auth-input"
            placeholder="Username"
            required
          />
          <input
            type="password"
            className="auth-input"
            placeholder="Password"
            required
          />

          <button className="auth-btn">Login</button>
        </form>
      </div>
    </div>
  );
}
