export default function Navbar({ user, onNavigate, onLogout, active }) {
  return (
    <div
      className="container"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        paddingTop: 12,
      }}
    >
      <div>
        <button
          className={active === "courses" ? "" : "secondary"}
          onClick={() => onNavigate("courses")}
        >
          Courses
        </button>
        <button
          className={active === "books" ? "" : "secondary"}
          onClick={() => onNavigate("books")}
          style={{ marginLeft: 8 }}
        >
          Books
        </button>
        <button
          className={active === "sections" ? "" : "secondary"}
          onClick={() => onNavigate("sections")}
          style={{ marginLeft: 8 }}
        >
          Sections
        </button>
        <button
          className={active === "registrations" ? "" : "secondary"}
          onClick={() => onNavigate("registrations")}
          style={{ marginLeft: 8 }}
        >
          Registrations
        </button>
        <button
          className={active === "students" ? "" : "secondary"}
          onClick={() => onNavigate("students")}
          style={{ marginLeft: 8 }}
        >
          Students
        </button>
        <button
          className={active === "instructors" ? "" : "secondary"}
          onClick={() => onNavigate("instructors")}
          style={{ marginLeft: 8 }}
        >
          Instructors
        </button>
        <button
          className={active === "profile" ? "" : "secondary"}
          onClick={() => onNavigate("profile")}
          style={{ marginLeft: 8 }}
        >
          Profile
        </button>
        {user?.role === "student" && (
          <button
            className={active === "schedule" ? "" : "secondary"}
            onClick={() => onNavigate("schedule")}
            style={{ marginLeft: 8 }}
          >
            My Schedule
          </button>
        )}
      </div>
      <div>
        <span style={{ marginRight: 12 }}>
          {user?.role}: {user?.user?.email}
        </span>
        <button className="secondary" onClick={onLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}
