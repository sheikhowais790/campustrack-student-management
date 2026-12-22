import { useCallback, useEffect, useState } from "react";
import { api } from "../api/client.js";
import { useAuth } from "../auth/AuthContext.jsx";

const initialForm = {
  studentCode: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  className: "",
};
export default function Students() {
  const { user } = useAuth();
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(initialForm);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const canEdit = ["ADMIN", "TEACHER"].includes(user?.role);
  const loadStudents = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/students", {
        params: { search, limit: 100 },
      });
      setStudents(data.items);
    } catch (err) {
      setError(err.response?.data?.error || "Unable to load students.");
    } finally {
      setLoading(false);
    }
  }, [search]);
  useEffect(() => {
    const timer = setTimeout(loadStudents, 250);
    return () => clearTimeout(timer);
  }, [loadStudents]);
  async function submit(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    try {
      await api.post("/students", form);
      setForm(initialForm);
      setShowForm(false);
      setNotice("Student added successfully.");
      await loadStudents();
    } catch (err) {
      setError(err.response?.data?.error || "Unable to create student.");
    }
  }
  async function deactivate(id) {
    if (!window.confirm("Deactivate this student record?")) return;
    try {
      await api.delete(`/students/${id}`);
      setNotice("Student deactivated.");
      await loadStudents();
    } catch (err) {
      setError(err.response?.data?.error || "Unable to deactivate student.");
    }
  }
  async function activate(id) {
    if (!window.confirm("Activate this student record?")) return;

    try {
      await api.patch(`/students/${id}/activate`);
      setNotice("Student activated successfully.");
      await loadStudents();
    } catch (err) {
      setError(err.response?.data?.error || "Unable to activate student.");
    }
  }
  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">DIRECTORY</span>
          <h1>Students</h1>
          <p className="muted">Search and manage student records.</p>
        </div>
        {canEdit && (
          <button
            className="primary-button"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "Close form" : "+ Add student"}
          </button>
        )}
      </div>
      {error && <div className="alert">{error}</div>}
      {notice && <div className="notice">{notice}</div>}
      {showForm && (
        <form className="panel form-panel" onSubmit={submit}>
          <h2>Add a student</h2>
          <div className="form-grid">
            {[
              ["studentCode", "Student ID"],
              ["firstName", "First name"],
              ["lastName", "Last name"],
              ["email", "Email"],
              ["phone", "Phone"],
              ["className", "Class / program"],
            ].map(([key, label]) => (
              <label key={key}>
                {label}
                <input
                  value={form[key]}
                  type={key === "email" ? "email" : "text"}
                  required={key !== "phone"}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                />
              </label>
            ))}
          </div>
          <button className="primary-button">Save student</button>
        </form>
      )}
      <section className="panel table-panel">
        <div className="table-toolbar">
          <div>
            <h2>
              Student directory{" "}
              <span className="count-pill">{students.length}</span>
            </h2>
            <p className="muted">Student details and enrollment status.</p>
          </div>
          <input
            className="search-input"
            placeholder="Search name, email or ID…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>STUDENT ID</th>
                <th>CLASS</th>
                <th>EMAIL</th>
                <th>STATUS</th>
                {user?.role === "ADMIN" && <th />}
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>
                    <div className="student-cell">
                      <span className="avatar avatar-soft">
                        {student.firstName[0]}
                        {student.lastName[0]}
                      </span>
                      <strong>
                        {student.firstName} {student.lastName}
                      </strong>
                    </div>
                  </td>
                  <td>{student.studentCode}</td>
                  <td>{student.className}</td>
                  <td>{student.email}</td>
                  <td>
                    <span
                      className={
                        student.isActive ? "status status-active" : "status"
                      }
                    >
                      {student.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  {user?.role === "ADMIN" && (
                    <td>
                      {student.isActive ? (
                        <button
                          className="text-button danger-text"
                          onClick={() => deactivate(student.id)}
                        >
                          Deactivate
                        </button>
                      ) : (
                        <button
                          className="text-button"
                          onClick={() => activate(student.id)}
                        >
                          Activate
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && students.length === 0 && (
            <div className="empty-state">No matching students found.</div>
          )}
          {loading && <div className="empty-state">Loading students…</div>}
        </div>
      </section>
    </div>
  );
}
