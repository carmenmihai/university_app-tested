import { useEffect, useState } from "react";
import { api } from "../api";

export default function CourseDetails({ token, courseId, onBack, user }) {
  const [course, setCourse] = useState(null);
  const [books, setBooks] = useState([]);
  const [sections, setSections] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError("");
      try {
        const [c, b, s] = await Promise.all([
          api.courseById(token, courseId),
          api.courseBooks(token, courseId),
          api.courseSections(token, courseId),
        ]);
        setCourse(c);
        setBooks(b || []);
        setSections(s || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [token, courseId]);

  async function register(sectionId) {
    try {
      await api.register(token, sectionId);
      alert("Registered (or waitlisted) successfully");
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <h2>Course Details</h2>
          <button className="secondary" onClick={onBack}>
            Back
          </button>
        </div>
        {loading && <p>Loading…</p>}
        {error && <p style={{ color: "crimson" }}>{error}</p>}
        {course && (
          <>
            <div className="card">
              <div>
                <strong>{course.courseCode}</strong> — {course.name}
              </div>
              <div style={{ color: "#6b7280" }}>
                {course.department} • {course.credits} credits
              </div>
              {course.description && (
                <p style={{ marginTop: 8 }}>{course.description}</p>
              )}
            </div>
            <div className="card">
              <h3>Required Books</h3>
              {books.length === 0 && <div>No books listed.</div>}
              {books.map((cb) => (
                <div key={cb.id} className="card">
                  <div>
                    <strong>{cb.BOOKS?.title}</strong>
                  </div>
                  <div style={{ color: "#6b7280" }}>
                    {cb.BOOKS?.author} • ISBN {cb.BOOKS?.isbn}
                  </div>
                  {cb.isRequired ? (
                    <div style={{ color: "#059669" }}>Required</div>
                  ) : (
                    <div>Optional</div>
                  )}
                </div>
              ))}
            </div>
            <div className="card">
              <h3>Sections</h3>
              {sections.length === 0 && <div>No sections listed.</div>}
              {sections.map((s) => (
                <div key={s.id} className="card">
                  <div
                    className="row"
                    style={{ justifyContent: "space-between" }}
                  >
                    <div>
                      <div>
                        <strong>Section {s.sectionNumber}</strong> •{" "}
                        {s.semester} {s.year}
                      </div>
                      <div style={{ color: "#6b7280" }}>
                        Instructor #{s.instructorId}
                      </div>
                      <div style={{ color: "#6b7280" }}>
                        Capacity {s.capacity} • Enrolled {s.enrolledCount}
                      </div>
                    </div>
                    {user?.role === "student" && (
                      <button onClick={() => register(s.id)}>Register</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
