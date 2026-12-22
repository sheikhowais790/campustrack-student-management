import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';

export default function Layout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  function logout() { signOut(); navigate('/login'); }
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">C</span><span>CampusTrack<small>STUDENT PORTAL</small></span></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>
        <NavLink to="/" end>▦ <span>Overview</span></NavLink>
        <NavLink to="/students">♙ <span>Students</span></NavLink>
        <NavLink to="/courses">▤ <span>Courses</span></NavLink>
        <NavLink to="/attendance">◷ <span>Attendance</span></NavLink>
      </nav>
      <div className="sidebar-footer"><span className="avatar">{user?.name?.slice(0, 1) || 'U'}</span><div><strong>{user?.name}</strong><small>{user?.role}</small></div><button className="icon-button" onClick={logout} title="Sign out">↗</button></div>
    </aside>
    <main className="main-area"><header className="topbar"><div><span className="eyebrow">CAMPUS ADMINISTRATION</span><strong>Student Management Workspace</strong></div><span className="online"><i/> System online</span></header><section className="content"><Outlet /></section></main>
  </div>;
}
