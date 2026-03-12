import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
  adminOnly?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, adminOnly = false }) => {
  const { user, userProfile, loading } = useAuth();

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  if (!user || !userProfile) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && userProfile.email !== 'admin@example.com') { // Replace with actual admin email
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;