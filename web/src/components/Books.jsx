import { useEffect, useState } from "react";
import { api } from "../api";

export default function Books({ token }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const res = await api.books(token, { search });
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
        <h2>Books</h2>
        <div className="row">
          <input
            placeholder="Search title/author/isbn"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={load}>Filter</button>
        </div>
        {loading && <p>Loading…</p>}
        {error && <p style={{ color: "crimson" }}>{error}</p>}
        {!loading &&
          items.map((b) => (
            <div key={b.id} className="card">
              <div>
                <strong>{b.title}</strong>
              </div>
              <div style={{ color: "#6b7280" }}>
                {b.author} • {b.publicationYear} • ISBN {b.isbn}
              </div>
              {b.price && <div style={{ color: "#6b7280" }}>${b.price}</div>}
            </div>
          ))}
      </div>
    </div>
  );
}
