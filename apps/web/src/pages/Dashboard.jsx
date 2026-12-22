import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api.get('/dashboard').then(({ data: result }) => setData(result)).catch(() => setError('Could not load dashboard statistics.')); }, []);
  const stats = data?.stats;
  return <div className="page-stack"><div className="page-heading"><div><span className="eyebrow">OVERVIEW</span><h1>Good day 👋</h1><p className="muted">Here is what is happening across your campus.</p></div><Link className="primary-button" to="/students">View students →</Link></div>
    {error && <div className="alert">{error}</div>}
    <div className="stats-grid">{[['Total students', stats?.students, '♙', 'Across all classes'], ['Active students', stats?.activeStudents, '✓', 'Currently enrolled'], ['Courses', stats?.courses, '▤', 'Available courses'], ['Enrollments', stats?.enrollments, '↗', 'Student-course links']].map(([label, value, icon, note]) => <div className="stat-card" key={label}><div className="stat-top"><span>{label}</span><b>{icon}</b></div><strong>{value ?? '—'}</strong><small>{note}</small></div>)}</div>
    <div className="panel-grid"><section className="panel"><div className="panel-heading"><div><h2>Recently added students</h2><p className="muted">The latest additions to your records.</p></div><Link to="/students">View all</Link></div>{data?.recentStudents?.length ? <div className="recent-list">{data.recentStudents.map((student) => <div className="recent-row" key={student.id}><span className="avatar avatar-soft">{student.firstName[0]}{student.lastName[0]}</span><div><strong>{student.firstName} {student.lastName}</strong><small>{student.studentCode} · {student.className}</small></div><span className={student.isActive ? 'status status-active' : 'status'}>{student.isActive ? 'Active' : 'Inactive'}</span></div>)}</div> : <p className="empty-state">{data ? 'No students yet. Add your first student from the Students page.' : 'Loading student records…'}</p>}</section>
    <section className="panel quick-panel"><h2>Quick actions</h2><p className="muted">Jump into common workflows.</p><Link to="/students" className="quick-link"><span>＋</span><div><strong>Manage students</strong><small>Add, search and update student records</small></div>→</Link><Link to="/courses" className="quick-link"><span>▤</span><div><strong>Explore courses</strong><small>Review subjects and enrollment counts</small></div>→</Link><Link to="/attendance" className="quick-link"><span>◷</span><div><strong>Record attendance</strong><small>Track attendance by course and date</small></div>→</Link></section></div>
  </div>;
}
