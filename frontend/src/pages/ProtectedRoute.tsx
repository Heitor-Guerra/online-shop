import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { logged_user } from "../services/authService";

export default function ProtectedRoute() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(
    null
  );

  const location = useLocation();

  useEffect(() => {
    let mounted = true;

    logged_user()
      .then(() => {
        if (mounted) {
          setIsAuthenticated(true);
        }
      })
      .catch(() => {
        if (mounted) {
          setIsAuthenticated(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  if (isAuthenticated === null) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
