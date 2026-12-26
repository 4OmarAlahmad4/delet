import { Navigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function ProtectedRoute({ allowedRole, children }) {
  const { currentUser } = useApp();
  if (!currentUser) return <Navigate to="/" replace />;
  if (allowedRole && currentUser.role !== allowedRole) return <Navigate to="/" replace />;
  return children;
}