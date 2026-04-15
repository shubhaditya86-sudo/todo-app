import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      setError("");
      const url = isLogin
        ? "http://localhost:5000/api/auth/login"
        : "http://localhost:5000/api/auth/signup";

      const body = isLogin
        ? { email, password }
        : { name, email, password };

      const res = await axios.post(url, body);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userName", res.data.name);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong!");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <h1>✅ TaskFlow</h1>
        <p>Manage your tasks beautifully.</p>
        <div className="auth-features">
          <div className="auth-feature-item">📅 Due dates & reminders</div>
          <div className="auth-feature-item">🔴 Priority levels</div>
          <div className="auth-feature-item">💬 Comments on tasks</div>
          <div className="auth-feature-item">🔍 Search & filter</div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-tabs">
          <button
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={!isLogin ? "active" : ""}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>

        <h2>{isLogin ? "Welcome Back 👋" : "Create Account 🚀"}</h2>
        <p className="auth-subtitle">
          {isLogin ? "Login to your TaskFlow account" : "Join TaskFlow today"}
        </p>

        {!isLogin && (
          <div className="auth-field">
            <label>Name</label>
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        )}

        <div className="auth-field">
          <label>Email</label>
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="auth-field">
          <label>Password</label>
          <input
            type="password"
            placeholder="••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
        </div> 
      


        {error && <div className="auth-error">⚠️ {error}</div>}

        <button className="auth-submit" onClick={handleSubmit}>
          {isLogin ? "Login →" : "Sign Up →"}
        </button>

        <p className="auth-switch">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;