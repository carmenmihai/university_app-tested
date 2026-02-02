import { useEffect, useState } from "react";
import { api } from "../api";

export default function Sections({ token, user }) {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    courseId: "",
    instructorId: "",
    semester: "",
    year: "",
  });

  function setFilter(key, val) {
    setFilters((prev) => ({ ...prev, [key]: val }));
  }

  async function load() {
    setLoading(true);
    setError("");
    try {
      const query = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v),
      );
      const res = await api.sections(token, query);
      setSections(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function register(sectionId) {
    try {
      await api.register(token, sectionId);
      alert("Registered (or waitlisted) successfully");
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
        <h2>Sections</h2>
        <div className="grid">
          <input
            placeholder="courseId"
            value={filters.courseId}
            onChange={(e) => setFilter("courseId", e.target.value)}
          />
          <input
            placeholder="instructorId"
            value={filters.instructorId}
            onChange={(e) => setFilter("instructorId", e.target.value)}
          />
          <input
            placeholder="semester (Fall/Spring/Summer)"
            value={filters.semester}
            onChange={(e) => setFilter("semester", e.target.value)}
          />
          <input
            placeholder="year"
            value={filters.year}
            onChange={(e) => setFilter("year", e.target.value)}
          />
        </div>
        <div className="row" style={{ marginTop: 8 }}>
          <button onClick={load}>Filter</button>
        </div>
        {loading && <p>Loading…</p>}
        {error && <p style={{ color: "crimson" }}>{error}</p>}
        {!loading &&
          sections.map((s) => (
            <div key={s.id} className="card">
              <div className="row" style={{ justifyContent: "space-between" }}>
                <div>
                  <div>
                    <strong>Section {s.sectionNumber}</strong> • {s.semester}{" "}
                    {s.year}
                  </div>
                  <div style={{ color: "#6b7280" }}>
                    Course #{s.courseId} • Instructor #{s.instructorId}
                  </div>
                  <div style={{ color: "#6b7280" }}>
                    Capacity {s.capacity} • Enrolled {s.enrolledCount}
                  </div>
                  {s.meetingDays && (
                    <div style={{ color: "#6b7280" }}>
                      {s.meetingDays}{" "}
                      {s.startTime ? `• ${s.startTime} - ${s.endTime}` : ""}
                    </div>
                  )}
                </div>
                {user?.role === "student" && (
                  <div>
                    <button onClick={() => register(s.id)}>Register</button>
                  </div>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
