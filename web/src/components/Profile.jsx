import { useState } from "react";
import { api } from "../api";

export default function Profile({ token, me }) {
  const role = me?.role;
  const user = me?.user || {};
  const [form, setForm] = useState({
    firstName: user.firstName || "",
    lastName: user.lastName || "",
    phone: user.phone || "",
    address: user.address || "",
    major: user.major || "",
    department: user.department || "",
    officeLocation: user.officeLocation || "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  function update(k, v) {
    setForm((prev) => ({ ...prev, [k]: v }));
  }

  async function onSave() {
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      if (role === "student") {
        await api.updateStudent(token, user.id, form);
      } else if (role === "instructor") {
        await api.updateInstructor(token, user.id, form);
      }
      setSaved(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>My Profile</h2>
        <div style={{ color: "#6b7280", marginBottom: 8 }}>
          {role} • {user.email}
        </div>
        <div className="grid">
          <input
            placeholder="First name"
            value={form.firstName}
            onChange={(e) => update("firstName", e.target.value)}
          />
          <input
            placeholder="Last name"
            value={form.lastName}
            onChange={(e) => update("lastName", e.target.value)}
          />
          <input
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
          {role === "student" && (
            <>
              <input
                placeholder="Address"
                value={form.address}
                onChange={(e) => update("address", e.target.value)}
              />
              <input
                placeholder="Major"
                value={form.major}
                onChange={(e) => update("major", e.target.value)}
              />
            </>
          )}
          {role === "instructor" && (
            <>
              <input
                placeholder="Department"
                value={form.department}
                onChange={(e) => update("department", e.target.value)}
              />
              <input
                placeholder="Office location"
                value={form.officeLocation}
                onChange={(e) => update("officeLocation", e.target.value)}
              />
            </>
          )}
        </div>
        <div className="row" style={{ marginTop: 10 }}>
          <button onClick={onSave} disabled={saving}>
            {saving ? "Saving…" : "Save"}
          </button>
          {saved && (
            <span style={{ marginLeft: 8, color: "#059669" }}>Saved</span>
          )}
        </div>
        {error && <p style={{ color: "crimson" }}>{error}</p>}
      </div>
    </div>
  );
}
