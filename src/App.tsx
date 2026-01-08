// src/App.tsx - KTHEJE SI ISHTE
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

import { AuthProvider, useAuth } from "./context/AuthContext";
import { UserProvider } from "./context/UserContext";
import { EmployerProvider } from "./context/EmployerContext";
import { AdvertiserProvider } from "./context/AdvertiserContext";

import Navbar from "./testing/components/Navbar";
import Home from "./pages/Home";
import JobsPage from "./pages/JobsPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPaswword";
import JobDetailPage from "./testing/components/JobDetailPagel1";
import Contact from "./pages/Contact";

import UserDashboard from "./accounts/user/UserDashboard";
import EmployerDashboard from "./accounts/employer/EmployerDashboard";
import AdminDashboard from "./accounts/admin/AdminDashboard";
import AdvertiserDashboard from "./accounts/ads/AdvertiserDashboard";

import AboutUs from "./pages/about/AboutUS";
import EmployersPage from "./pages/about/EmployersPage";
import JobSeekersPage from "./pages/about/JobSeekersPage";
import SponsoredPage from "./pages/about/SponsoredPage";

const RoleProtectedRoute: React.FC<{
  children: React.ReactNode;
  allowedRoles: string[];
}> = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  const location = useLocation();
  const toastShown = React.useRef(false);

  const normalizedUserType =
    user?.userType === "user" ? "jobseeker" : user?.userType;

  React.useEffect(() => {
    if (!loading && !toastShown.current) {
      if (!user) {
        toast.error("Duhet të jesh i loguar!");
        toastShown.current = true;
      } else if (
        normalizedUserType &&
        !allowedRoles.includes(normalizedUserType)
      ) {
        toast.error("Nuk ke akses në këtë faqe!");
        toastShown.current = true;
      }
    }
  }, [user, loading, allowedRoles, normalizedUserType]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-950 to-indigo-950">
        <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (normalizedUserType && !allowedRoles.includes(normalizedUserType)) {
    const redirectMap: Record<string, string> = {
      admin: "/admin",
      employer: "/employer-dashboard",
      advertiser: "/advertiser-dashboard",
      jobseeker: "/dashboard",
      user: "/dashboard",
    };
    return <Navigate to={redirectMap[normalizedUserType] || "/"} replace />;
  }

  return <>{children}</>;
};

const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 text-white">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/job-info/:id" element={<JobDetailPage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/employers" element={<EmployersPage />} />
        <Route path="/jobseekers" element={<JobSeekersPage />} />
        <Route path="/sponsored" element={<SponsoredPage />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route
          path="/cv-builder"
          element={
            <RoleProtectedRoute allowedRoles={["jobseeker", "user"]}>
              <Navigate to="/dashboard/cv-builder" replace />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/dashboard/*"
          element={
            <RoleProtectedRoute allowedRoles={["jobseeker", "user"]}>
              <UserDashboard />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/employer-dashboard/*"
          element={
            <RoleProtectedRoute allowedRoles={["employer"]}>
              <EmployerProvider>
                <EmployerDashboard />
              </EmployerProvider>
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/advertiser-dashboard/*"
          element={
            <RoleProtectedRoute allowedRoles={["advertiser"]}>
              <AdvertiserProvider>
                <AdvertiserDashboard />
              </AdvertiserProvider>
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/admin/*"
          element={
            <RoleProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </RoleProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Toaster position="top-right" />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <UserProvider>
          <AppContent />
        </UserProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
