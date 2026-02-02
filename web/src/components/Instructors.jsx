import { useEffect, useState } from "react";
import { api } from "../api";

export default function Instructors({ token }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const res = await api.instructors(token, { search });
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
        <h2>Instructors</h2>
        <div className="row">
          <input
            placeholder="Search name/email/department"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={load}>Filter</button>
        </div>
        {loading && <p>Loading…</p>}
        {error && <p style={{ color: "crimson" }}>{error}</p>}
        {!loading &&
          items.map((i) => (
            <div key={i.id} className="card">
              <div className="row" style={{ justifyContent: "space-between" }}>
                <div>
                  <div>
                    <strong>
                      {i.firstName} {i.lastName}
                    </strong>
                  </div>
                  <div style={{ color: "#6b7280" }}>
                    {i.email} • {i.department} • {i.officeLocation}
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
