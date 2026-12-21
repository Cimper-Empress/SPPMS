import React from "react";
import "./App.css";

function App() {
  return (
    <div className="login-page">
      <div className="login-card">

        <div className="logo">SPPMS</div>

        <h1>Welcome Back</h1>

        <p className="subtitle">
          Student Project Progress Monitoring System
        </p>

        <form>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your university email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <label>Login As</label>
          <select required defaultValue="">
            <option value="" disabled>Select your role</option>
            <option>Student</option>
            <option>Lecturer</option>
            <option>Administrator</option>
          </select>

          <button type="submit">Sign In</button>
        </form>

        <p className="footer">
          University Project Monitoring Portal
        </p>

      </div>
    </div>
  );
}

export default App;
