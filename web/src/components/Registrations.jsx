import { useEffect, useState } from "react";
import { api } from "../api";

export default function Registrations({ token, role }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sectionId, setSectionId] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const params = role === "instructor" && sectionId ? { sectionId } : {};
      const res = await api.registrations(token, params);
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
        <h2>Registrations</h2>
        {role === "instructor" && (
          <div className="row">
            <input
              placeholder="Filter by sectionId"
              value={sectionId}
              onChange={(e) => setSectionId(e.target.value)}
            />
            <button onClick={load}>Load</button>
          </div>
        )}
        {loading && <p>Loading…</p>}
        {error && <p style={{ color: "crimson" }}>{error}</p>}
        {!loading &&
          items.map((r) => (
            <div key={r.id} className="card">
              <div className="row" style={{ justifyContent: "space-between" }}>
                <div>
                  <div>
                    <strong>Registration #{r.id}</strong> • Section #
                    {r.sectionId} • {r.status}
                  </div>
                  {r.STUDENT && (
                    <div style={{ color: "#6b7280" }}>
                      Student: {r.STUDENT.firstName} {r.STUDENT.lastName} •{" "}
                      {r.STUDENT.email}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
