import React, { useState } from "react";

export default function Register({ onRegistered }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user", // default role
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        alert(data.msg || "Registered successfully!");
        if (onRegistered) onRegistered(form.role);
      } else {
        alert(data.msg || "Registration failed");
      }
    } catch (error) {
      alert("Error connecting to the server");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          autoComplete="name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <br />
        <br />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          autoComplete="email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <br />
        <br />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          autoComplete="new-password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <br />
        <br />

        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <br />
        <br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
