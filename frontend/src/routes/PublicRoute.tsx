import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = () => {
  const token = localStorage.getItem("token");

  // If logged in, block access to login/register
  return token ? <Navigate to="/" replace /> : <Outlet />;
};

export default PublicRoute;
