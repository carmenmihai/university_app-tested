import { useState } from "react";
import { api, saveToken } from "../api";

export default function Login({ onLoggedIn }) {
  const [email, setEmail] = useState("jane.doe@example.edu");
  const [role, setRole] = useState("student");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.login(email, role);
      saveToken(res.token);
      onLoggedIn(res.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Login</h2>
        <p>Use demo accounts seeded by the API.</p>
        <form onSubmit={handleSubmit} className="grid">
          <label className="row">
            <span style={{ width: 100 }}>Email</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@university.edu"
            />
          </label>
          <label className="row">
            <span style={{ width: 100 }}>Role</span>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="student">student</option>
              <option value="instructor">instructor</option>
            </select>
          </label>
          <div className="row">
            <button type="submit" disabled={loading}>
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </div>
        </form>
        {error && <p style={{ color: "crimson" }}>{error}</p>}
        <div className="space" />
        <div className="card" style={{ background: "#f9fafb" }}>
          <div>
            <strong>Student</strong>: jane.doe@example.edu
          </div>
          <div>
            <strong>Instructor</strong>: ada@university.edu
          </div>
        </div>
      </div>
    </div>
  );
}
