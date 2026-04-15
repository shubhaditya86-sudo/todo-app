import React, { useState } from "react";
import "../App.css";

function Profile() {
  const [username, setUsername] = useState(localStorage.getItem("userName") || "");
  const [email, setEmail] = useState(localStorage.getItem("userEmail") || "");
  const [password, setPassword] = useState(localStorage.getItem("userPassword") || "");
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem("userName", username);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);
    
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="app">
        <div className="page-header">
          <h2>👤 Account Details</h2>
          <p>Update your personal information</p>
        </div>

        <div style={{ maxWidth: '500px', margin: '40px auto', background: '#1c1c28', padding: '30px', borderRadius: '16px', border: '1px solid #2a2a3d' }}>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', color: '#9ca3af', marginBottom: '8px', fontSize: '0.9rem' }}>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{ width: '100%', boxSizing: 'border-box', padding: '12px', borderRadius: '8px', border: '1px solid #2a2a3d', background: '#0f0f13', color: '#fff', fontSize: '1rem', outline: 'none' }}
              placeholder="Username"
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', color: '#9ca3af', marginBottom: '8px', fontSize: '0.9rem' }}>Email Account</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', boxSizing: 'border-box', padding: '12px', borderRadius: '8px', border: '1px solid #2a2a3d', background: '#0f0f13', color: '#fff', fontSize: '1rem', outline: 'none' }}
              placeholder="your@email.com"
            />
          </div>

          <div style={{ marginBottom: '30px' }}>
            <label style={{ display: 'block', color: '#9ca3af', marginBottom: '8px', fontSize: '0.9rem' }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', boxSizing: 'border-box', padding: '12px', borderRadius: '8px', border: '1px solid #2a2a3d', background: '#0f0f13', color: '#fff', fontSize: '1rem', outline: 'none' }}
              placeholder="••••••••"
            />
          </div>

          <button 
            onClick={handleSave}
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: 'none', background: 'linear-gradient(135deg, #a78bfa, #60a5fa)', color: '#fff', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' }}
          >
            {isSaved ? "Saved Successfully ✅" : "Save Details"}
          </button>
        </div>
    </div>
  );
}

export default Profile;