// src/components/CreateCVButton.tsx – VERSIONI PËRFUNDIMTAR

import React from "react";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-hot-toast";

const CreateCVButton: React.FC<{ className?: string }> = ({
  className = "",
}) => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  const handleCreateCV = () => {
    if (loading) return;

    if (!user) {
      toast.error("Duhet të kyçesh për të krijuar një CV!");
      // Ruaj destinacionin pas login-it
      navigate("/login", { state: { from: "/dashboard/cv-builder" } });
      return;
    }

    const userType = user.userType === "user" ? "jobseeker" : user.userType;

    if (userType !== "jobseeker") {
      toast.error("Vetëm kërkuesit e punës mund të krijojnë CV!");
      // Ridrejto sipas rolit
      switch (userType) {
        case "employer":
          navigate("/employer-dashboard");
          break;
        case "advertiser":
          navigate("/advertiser-dashboard");
          break;
        case "admin":
          navigate("/admin");
          break;
        default:
          navigate("/");
      }
      return;
    }

    // SUKSES: Është jobseeker → shko direkt te CV Builder brenda dashboard-it
    navigate("/dashboard/cv-builder");
  };

  return (
    <button
      onClick={handleCreateCV}
      className={`px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-xl font-medium inline-flex items-center gap-2 hover:opacity-90 transition shadow-lg ${className}`}
    >
      <Plus className="w-5 h-5" />
      Krijo CV të ri
    </button>
  );
};

export default CreateCVButton;
