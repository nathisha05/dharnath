import React, { useEffect, useState } from "react";
import Register from "./Register";
import Login from "./Login";
import UserPage from "./UserPage";
import AdminPage from "./AdminPage";

export default function App() {
  const [role, setRole] = useState(null);

  useEffect(() => {
    const savedRole = localStorage.getItem("role");
    if (savedRole) setRole(savedRole);
  }, []);

  const handleLoggedIn = (newRole) => {
    if (newRole) {
      localStorage.setItem("role", newRole);
      setRole(newRole);
    }
  };

  const handleRegistered = (newRole) => {
    // On register, move to user page if role is user (or to selected role if needed)
    if (newRole) {
      localStorage.setItem("role", newRole);
      setRole(newRole);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setRole(null);
  };

  if (role === "admin") {
    return <AdminPage onLogout={handleLogout} />;
  }
  if (role === "user") {
    return <UserPage onLogout={handleLogout} />;
  }

  return (
    <div>
      <Register onRegistered={handleRegistered} />
      <Login onLoggedIn={handleLoggedIn} />
    </div>
  );
}
