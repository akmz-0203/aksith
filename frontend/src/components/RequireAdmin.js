// frontend/src/components/RequireAdmin.js
import { Navigate } from "react-router-dom";

function RequireAdmin({ children }) {
  const stored = localStorage.getItem("user");
  const user = stored ? JSON.parse(stored) : null;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default RequireAdmin;