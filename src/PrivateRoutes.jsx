import React, { use } from "react";
import { AuthContext } from "./Components/AuthContext";
import { Navigate, useLocation } from "react-router";

const PrivateRoutes = ({ children }) => {
  const { user, loading } = use(AuthContext);

  const location = useLocation();
  console.log(location);

  if (user) {
    return children;
  }

  if (loading) {
    return <span className="loading loading-spinner loading-xl"></span>;
  }

  return <Navigate state={location?.pathname} to="/login"></Navigate>;
};

export default PrivateRoutes;
