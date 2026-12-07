
import { Navigate } from "react-router-dom";
import authService from "../services/authService";

function ProtectedRoute({ allowedRole, children }) {
  const token = authService.getToken();
  const user = authService.getCurrentUser();

  if (!token || !user) {
    return <Navigate to="/" replace />;
  }

  if (user.role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
