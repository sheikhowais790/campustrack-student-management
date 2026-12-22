import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  if (loading) return <div className="page-loading">Loading your workspace…</div>;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
