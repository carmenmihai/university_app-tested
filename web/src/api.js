const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";

function headers(token) {
  const h = { "Content-Type": "application/json" };
  if (token) h["Authorization"] = `Bearer ${token}`;
  return h;
}

async function request(path, { method = "GET", body, token } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: headers(token),
    body: body ? JSON.stringify(body) : undefined,
  });
  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await res.json()
    : await res.text();
  if (!res.ok) {
    const message = data && data.error ? data.error : res.statusText;
    throw new Error(message || "Request failed");
  }
  return data;
}

export const api = {
  base: API_BASE,
  login: (email, role) =>
    request("/auth/login", { method: "POST", body: { email, role } }),
  me: (token) => request("/auth/me", { token }),
  courses: (token, params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/api/courses${qs ? `?${qs}` : ""}`, { token });
  },
  courseById: (token, id) => request(`/api/courses/${id}`, { token }),
  courseBooks: (token, id) => request(`/api/courses/${id}/books`, { token }),
  courseSections: (token, id) =>
    request(`/api/courses/${id}/sections`, { token }),
  sections: (token, params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/api/sections${qs ? `?${qs}` : ""}`, { token });
  },
  register: (token, sectionId) =>
    request("/api/registrations/register", {
      method: "POST",
      token,
      body: { sectionId },
    }),
  drop: (token, registrationId) =>
    request("/api/registrations/drop", {
      method: "POST",
      token,
      body: { registrationId },
    }),
  schedules: (token, params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/api/schedules${qs ? `?${qs}` : ""}`, { token });
  },
  registrations: (token, params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/api/registrations${qs ? `?${qs}` : ""}`, { token });
  },
  books: (token, params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/api/books${qs ? `?${qs}` : ""}`, { token });
  },
  bookById: (token, id) => request(`/api/books/${id}`, { token }),
  students: (token, params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/api/students${qs ? `?${qs}` : ""}`, { token });
  },
  studentById: (token, id) => request(`/api/students/${id}`, { token }),
  updateStudent: (token, id, body) =>
    request(`/api/students/${id}`, { method: "PUT", token, body }),
  instructors: (token, params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/api/instructors${qs ? `?${qs}` : ""}`, { token });
  },
  instructorById: (token, id) => request(`/api/instructors/${id}`, { token }),
  updateInstructor: (token, id, body) =>
    request(`/api/instructors/${id}`, { method: "PUT", token, body }),
};

export function saveToken(t) {
  localStorage.setItem("university.token", t);
}
export function loadToken() {
  return localStorage.getItem("university.token");
}
export function clearToken() {
  localStorage.removeItem("university.token");
}
