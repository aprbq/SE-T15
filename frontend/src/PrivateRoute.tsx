import React from "react";
import { Navigate, useLocation } from "react-router-dom";

interface PrivateRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[]; 
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children, allowedRoles }) => {
  const isLogin = localStorage.getItem("isLogin") === "true";
  const accessLevel = localStorage.getItem("access_level");
  const location = useLocation();

  if (!isLogin) {
    return <Navigate to="/noemployee" />;
  }

  if (allowedRoles && !allowedRoles.includes(accessLevel || "")) {
    localStorage.clear();   
    <Navigate to="/noemployee" state={{ from: location }} />; 
    return 
  }

  return <>{children}</>;
};

export default PrivateRoute;

