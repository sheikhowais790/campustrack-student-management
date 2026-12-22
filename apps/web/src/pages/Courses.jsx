import { useEffect, useState } from 'react';
import { api } from '../api/client.js';
import { useAuth } from '../auth/AuthContext.jsx';

const blank = { courseCode: '', title: '', instructor: '', description: '', credits: 3 };
export default function Courses() {
  const { user } = useAuth(); const [courses, setCourses] = useState([]); const [form, setForm] = useState(blank);
  const [showForm, setShowForm] = useState(false); const [error, setError] = useState(''); const [notice, setNotice] = useState('');
  const canEdit = ['ADMIN','TEACHER'].includes(user?.role);
  async function load() { try { const { data } = await api.get('/courses'); setCourses(data.courses); } catch (err) { setError(err.response?.data?.error || 'Unable to load courses.'); } }
  useEffect(() => { load(); }, []);
  async function submit(event) { event.preventDefault(); setError(''); try { await api.post('/courses', { ...form, credits: Number(form.credits) }); setForm(blank); setShowForm(false); setNotice('Course created.'); await load(); } catch (err) { setError(err.response?.data?.error || 'Unable to create course.'); } }
  return <div className="page-stack"><div className="page-heading"><div><span className="eyebrow">ACADEMICS</span><h1>Courses</h1><p className="muted">Browse course catalog and enrollment totals.</p></div>{canEdit && <button className="primary-button" onClick={() => setShowForm(!showForm)}>{showForm ? 'Close form' : '+ Add course'}</button>}</div>
    {error && <div className="alert">{error}</div>}{notice && <div className="notice">{notice}</div>}
    {showForm && <form className="panel form-panel" onSubmit={submit}><h2>Create a course</h2><div className="form-grid">{[['courseCode','Course code'],['title','Course title'],['instructor','Instructor'],['credits','Credits'],['description','Description']].map(([key,label]) => <label key={key}>{label}<input required={key !== 'description'} value={form[key]} type={key === 'credits' ? 'number' : 'text'} min={key === 'credits' ? 1 : undefined} max={key === 'credits' ? 12 : undefined} onChange={(e) => setForm({ ...form, [key]: e.target.value })}/></label>)}</div><button className="primary-button">Save course</button></form>}
    <div className="course-grid">{courses.map((course, index) => <article className="panel course-card" key={course.id}><div className={`course-icon course-icon-${index % 3}`}>▤</div><span className="course-code">{course.courseCode} · {course.credits} CREDITS</span><h2>{course.title}</h2><p>{course.description || 'No course description provided.'}</p><div className="course-foot"><span>Instructor</span><strong>{course.instructor}</strong></div><div className="course-enrolled">{course._count?.enrollments ?? 0} students enrolled</div></article>)}{courses.length === 0 && <div className="panel empty-state">No courses have been added yet.</div>}</div>
  </div>;
}
