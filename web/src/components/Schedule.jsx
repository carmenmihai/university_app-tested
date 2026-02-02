import { useEffect, useState } from "react";
import { api } from "../api";

export default function Schedule({ token }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const res = await api.schedules(token);
      setItems(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function drop(registrationId) {
    try {
      await api.drop(token, registrationId);
      await load();
    } catch (err) {
      alert(err.message);
    }
  }

  useEffect(() => {
    load(); // eslint-disable-next-line
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h2>My Schedule</h2>
        {loading && <p>Loading…</p>}
        {error && <p style={{ color: "crimson" }}>{error}</p>}
        {!loading && items.length === 0 && <p>No scheduled classes yet.</p>}
        {!loading &&
          items.map((i) => (
            <div key={i.id} className="card">
              <div className="row" style={{ justifyContent: "space-between" }}>
                <div>
                  <div>
                    <strong>
                      {i.semester} {i.year}
                    </strong>{" "}
                    • Section #{i.sectionId}
                  </div>
                  <div style={{ color: "#6b7280" }}>{i.status}</div>
                </div>
                <div>
                  {i.status !== "dropped" && (
                    <button
                      className="secondary"
                      onClick={() => drop(i.registrationId)}
                    >
                      Drop
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
