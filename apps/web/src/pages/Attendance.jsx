import { useEffect, useState } from 'react';
import { api } from '../api/client.js';
import { useAuth } from '../auth/AuthContext.jsx';

const today = new Date().toISOString().slice(0, 10);
export default function Attendance() {
  const { user } = useAuth(); const [students, setStudents] = useState([]); const [courses, setCourses] = useState([]); const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ studentId: '', courseId: '', date: today, status: 'PRESENT', note: '' });
  const [error, setError] = useState(''); const [notice, setNotice] = useState('');
  async function load() {
    try { const [s, c, a] = await Promise.all([api.get('/students', { params: { limit: 100 } }), api.get('/courses'), api.get('/attendance')]);
      setStudents(s.data.items); setCourses(c.data.courses); setRecords(a.data.attendance);
    } catch (err) { setError(err.response?.data?.error || 'Unable to load attendance data.'); }
  }
  useEffect(() => { load(); }, []);
  async function submit(event) { event.preventDefault(); setError(''); setNotice(''); try { await api.post('/attendance', form); setNotice('Attendance saved. Existing records for the same student, course and date are updated.'); await load(); } catch (err) { setError(err.response?.data?.error || 'Unable to save attendance.'); } }
  const canEdit = ['ADMIN','TEACHER'].includes(user?.role);
  return <div className="page-stack"><div className="page-heading"><div><span className="eyebrow">CLASSROOM</span><h1>Attendance</h1><p className="muted">Record and review student attendance.</p></div></div>
    {error && <div className="alert">{error}</div>}{notice && <div className="notice">{notice}</div>}
    {canEdit && <form className="panel form-panel" onSubmit={submit}><h2>Record attendance</h2><div className="form-grid attendance-form"><label>Student<select required value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })}><option value="">Select student</option>{students.map((s) => <option key={s.id} value={s.id}>{s.studentCode} — {s.firstName} {s.lastName}</option>)}</select></label><label>Course<select required value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })}><option value="">Select course</option>{courses.map((c) => <option key={c.id} value={c.id}>{c.courseCode} — {c.title}</option>)}</select></label><label>Date<input type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}/></label><label>Status<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>{['PRESENT','ABSENT','LATE','EXCUSED'].map((v) => <option key={v}>{v}</option>)}</select></label><label>Note (optional)<input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} maxLength="500"/></label></div><button className="primary-button">Save attendance</button></form>}
    <section className="panel table-panel"><div className="table-toolbar"><div><h2>Attendance records</h2><p className="muted">Most recent entries first.</p></div><span className="count-pill">{records.length} records</span></div><div className="table-wrap"><table><thead><tr><th>DATE</th><th>STUDENT</th><th>COURSE</th><th>STATUS</th><th>NOTE</th></tr></thead><tbody>{records.map((r) => <tr key={r.id}><td>{new Date(r.date).toLocaleDateString()}</td><td>{r.student.firstName} {r.student.lastName}</td><td>{r.course.courseCode}</td><td><span className={`status status-${r.status.toLowerCase()}`}>{r.status}</span></td><td>{r.note || '—'}</td></tr>)}</tbody></table>{records.length === 0 && <div className="empty-state">No attendance records yet.</div>}</div></section>
  </div>;
}
