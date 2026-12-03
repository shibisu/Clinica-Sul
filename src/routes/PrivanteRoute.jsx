import { Navigate } from 'react-router-dom';
import { useClinica } from '../hooks/UseClinica';

export function PrivateRoute({ children }) {
  const { isAuthenticated, user } = useClinica();

  if (!isAuthenticated && !user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}