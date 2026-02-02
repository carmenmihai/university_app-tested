import { useEffect, useState } from "react";
import { api } from "../api";

export default function Courses({ token, onSelect }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const res = await api.courses(token, { search, department });
      setCourses(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h2>Courses</h2>
        <div className="row">
          <input
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <input
            placeholder="Department (e.g. CS)"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />
          <button onClick={load}>Filter</button>
        </div>
        {loading && <p>Loading…</p>}
        {error && <p style={{ color: "crimson" }}>{error}</p>}
        {!loading &&
          courses.map((c) => (
            <div key={c.id} className="card">
              <div className="row" style={{ justifyContent: "space-between" }}>
                <div>
                  <div>
                    <strong>{c.courseCode}</strong> — {c.name}
                  </div>
                  <div style={{ color: "#6b7280" }}>
                    {c.department} • {c.credits} credits
                  </div>
                </div>
                <div>
                  <button
                    className="secondary"
                    onClick={() => onSelect && onSelect(c.id)}
                  >
                    View
                  </button>
                </div>
              </div>
              {c.description && <p style={{ marginTop: 8 }}>{c.description}</p>}
            </div>
          ))}
      </div>
    </div>
  );
}
