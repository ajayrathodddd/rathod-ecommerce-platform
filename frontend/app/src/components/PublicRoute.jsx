import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

function PublicRoute({ children }) {
  const userInfo = useSelector(
    (state) => state.userLogin?.userInfo
  );

  if (userInfo && (userInfo.token || userInfo.access)) {
    return <Navigate to="/home" replace />;
  }

  return children;
}

export default PublicRoute;