import { Navigate } from 'react-router-dom';
import { UseClinic } from '../hooks/UseClinica';

export function PrivateRoute({ children }) {
  const { isAuthenticated } = UseClinic();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}import { Navigate } from 'react-router-dom';
import { UseClinica } from '../hooks/UseClinica';

export function PrivateRoute({ children }) {
  const { isAuthenticated } = UseClinica();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}