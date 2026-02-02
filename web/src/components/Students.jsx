import { useEffect, useState } from "react";
import { api } from "../api";

export default function Students({ token }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const res = await api.students(token, { search });
      setItems(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h2>Students</h2>
        <div className="row">
          <input
            placeholder="Search name/email/id"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={load}>Filter</button>
        </div>
        {loading && <p>Loading…</p>}
        {error && <p style={{ color: "crimson" }}>{error}</p>}
        {!loading &&
          items.map((s) => (
            <div key={s.id} className="card">
              <div className="row" style={{ justifyContent: "space-between" }}>
                <div>
                  <div>
                    <strong>
                      {s.firstName} {s.lastName}
                    </strong>
                  </div>
                  <div style={{ color: "#6b7280" }}>
                    {s.email} • {s.studentId} • {s.major}
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
