
import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedRoute({ children, adminOnly = false }) {
  const location = useLocation();

  const userInfo = useSelector(
    (state) => state.userLogin?.userInfo
  );

  if (!userInfo || !(userInfo.token || userInfo.access)) {
    return (
      <Navigate
        to={`/login?redirect=${encodeURIComponent(
          location.pathname + location.search
        )}`}
        replace
      />
    );
  }

  if (adminOnly && !userInfo.isAdmin) {
    return <Navigate to="/home" replace />;
  }

  return children;
}

export default ProtectedRoute;
