// src/components/RoleProtectedRoute.tsx - FIXED
import React, { useEffect, useRef } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

interface RoleProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: string[];
}

const RoleProtectedRoute: React.FC<RoleProtectedRouteProps> = ({
  children,
  allowedRoles,
}) => {
  const { user, loading } = useAuth();
  const location = useLocation();
  const hasShownToast = useRef(false);

  // Normalize user role for comparison
  const normalizedUserType =
    user?.userType === "user" ? "jobseeker" : user?.userType;

  // Show toast notification after render, not during
  useEffect(() => {
    if (
      !loading &&
      user &&
      normalizedUserType &&
      !allowedRoles.includes(normalizedUserType) &&
      !hasShownToast.current
    ) {
      toast.error("Nuk ke akses në këtë seksion.");
      hasShownToast.current = true;
    }
  }, [user, loading, allowedRoles, normalizedUserType]);

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-950 to-indigo-950">
        <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Not logged in
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Wrong role - redirect to appropriate dashboard
  if (normalizedUserType && !allowedRoles.includes(normalizedUserType)) {
    const redirectMap: Record<string, string> = {
      admin: "/admin",
      employer: "/employer-dashboard",
      advertiser: "/advertiser-dashboard",
      jobseeker: "/dashboard",
    };

    return <Navigate to={redirectMap[normalizedUserType] || "/"} replace />;
  }

  // All checks passed
  return <>{children}</>;
};

export default RoleProtectedRoute;
