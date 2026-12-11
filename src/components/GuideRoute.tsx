import { useAuth } from "@clerk/react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useStudent } from "../lib/StudentContext";

export function GuideRoute() {
  const { isLoaded, isSignedIn } = useAuth();
  const location = useLocation();
  const { loading, isGuide } = useStudent();

  if (!isLoaded || (isSignedIn && loading)) {
    return (
      <div style={{ padding: "48px 24px", textAlign: "center", color: "var(--sub)" }}>
        Loading guide room…
      </div>
    );
  }

  if (!isSignedIn) {
    return <Navigate to="/sign-in" replace state={{ from: location.pathname }} />;
  }

  if (!isGuide) {
    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
}