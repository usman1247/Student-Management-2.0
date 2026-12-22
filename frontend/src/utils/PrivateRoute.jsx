import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {
  // Get token from localStorage
  const token = localStorage.getItem("token");

  // If no token, redirect to login
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Otherwise, allow access
  return children;
}

export default PrivateRoute;