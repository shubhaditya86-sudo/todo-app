import React, { useState } from "react";
import axios from "axios";
import "./Auth.css";

function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email || !password) {
      setError("Please fill all fields!");
      return;
    }
    if (!isLogin && !name) {
      setError("Please enter your name!");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const url = isLogin
        ? "http://localhost:5000/api/auth/login"
        : "http://localhost:5000/api/auth/signup";

      const data = isLogin
        ? { email, password }
        : { name, email, password };

      const res = await axios.post(url, data);

      // Token aur naam save karo
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userName", res.data.name);

      onLogin(res.data.name);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-app">
      <div className="auth-container">

        <div className="auth-left">
          <h1>✅ TaskFlow</h1>
          <p>Manage your tasks beautifully.</p>
          <ul className="features">
            <li>📅 Due dates & reminders</li>
            <li>🔴 Priority levels</li>
            <li>💬 Comments on tasks</li>
            <li>🔍 Search & filter</li>
          </ul>
        </div>

        <div className="auth-right">
          <div className="auth-tabs">
            <button
              className={isLogin ? "active" : ""}
              onClick={() => { setIsLogin(true); setError(""); }}
            >
              Login
            </button>
            <button
              className={!isLogin ? "active" : ""}
              onClick={() => { setIsLogin(false); setError(""); }}
            >
              Sign Up
            </button>
          </div>

          <h2>{isLogin ? "Welcome Back 👋" : "Create Account 🚀"}</h2>
          <p className="auth-sub">
            {isLogin ? "Login to your TaskFlow account" : "Start organizing your life today"}
          </p>

          {!isLogin && (
            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
          </div>

          {error && <div className="error-msg">⚠️ {error}</div>}

          <button
            className="auth-btn"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Please wait..." : isLogin ? "Login →" : "Create Account →"}
          </button>

          <p className="switch-text">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <span onClick={() => { setIsLogin(!isLogin); setError(""); }}>
              {isLogin ? " Sign Up" : " Login"}
            </span>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Auth;