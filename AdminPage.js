import React from "react";

export default function AdminPage({ onLogout }) {
  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <h2>Admin Page</h2>
      <p>Welcome, admin.</p>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
}
