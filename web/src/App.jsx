import { useEffect, useState } from "react";
import { api, loadToken, clearToken } from "./api";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Courses from "./components/Courses";
import Sections from "./components/Sections";
import Schedule from "./components/Schedule";
import Books from "./components/Books";
import Students from "./components/Students";
import Instructors from "./components/Instructors";
import Registrations from "./components/Registrations";
import Profile from "./components/Profile";
import CourseDetails from "./components/CourseDetails";

export default function App() {
  const [token, setToken] = useState(loadToken());
  const [user, setUser] = useState(null);
  const [view, setView] = useState("courses");
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [health, setHealth] = useState("checking…");

  useEffect(() => {
    fetch(`${api.base}/health`)
      .then((r) => r.json())
      .then(() => setHealth("ok"))
      .catch(() => setHealth("unavailable"));
  }, []);

  useEffect(() => {
    async function fetchMe(t) {
      try {
        const me = await api.me(t);
        setUser(me);
      } catch {
        setUser(null);
      }
    }
    if (token) fetchMe(token);
  }, [token]);

  function onLogout() {
    clearToken();
    setToken(null);
    setUser(null);
  }

  if (!token || !user) {
    return (
      <div>
        <div className="container" style={{ paddingTop: 12, color: "#6b7280" }}>
          API health: {health}
        </div>
        <Login onLoggedIn={setToken} />
      </div>
    );
  }

  return (
    <div>
      <Navbar
        user={user}
        onNavigate={setView}
        onLogout={onLogout}
        active={view}
      />
      <div className="container" style={{ paddingTop: 12, color: "#6b7280" }}>
        API health: {health} • Base: {api.base}
      </div>
      {view === "courses" && (
        <Courses
          token={token}
          onSelect={(id) => {
            setSelectedCourseId(id);
            setView("courseDetails");
          }}
        />
      )}
      {view === "courseDetails" && selectedCourseId && (
        <CourseDetails
          token={token}
          courseId={selectedCourseId}
          user={user}
          onBack={() => setView("courses")}
        />
      )}
      {view === "sections" && <Sections token={token} user={user} />}
      {view === "schedule" && user.role === "student" && (
        <Schedule token={token} />
      )}
      {view === "books" && <Books token={token} />}
      {view === "students" && <Students token={token} />}
      {view === "instructors" && <Instructors token={token} />}
      {view === "registrations" && (
        <Registrations token={token} role={user.role} />
      )}
      {view === "profile" && <Profile token={token} me={user} />}
    </div>
  );
}
