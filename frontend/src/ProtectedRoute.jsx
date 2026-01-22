import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";

function ProtectedRoute() {
    const [isAuthenticated, setIsAuthenticated] = useState(null); // Check if access_token exists in cookies
  useEffect(() => {
    async function checkAuth() {
      try {
        const response = await fetch(`${import.meta.env.VITE_BASE_URI}/auth/verify`, {
          method: "GET",
          credentials: "include", // Important to send cookies
        });

        if (response.ok) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        setIsAuthenticated(false);
      }
    }
    checkAuth();
  }, []);
  if (isAuthenticated === null) {
    return <div>Loading...</div>; // Show a loading screen while checking
  }


  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
}

export default ProtectedRoute;
