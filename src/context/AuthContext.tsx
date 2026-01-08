// src/context/AuthContext.tsx - FINAL VERSION ME UPDATEUSER
import React, { createContext, useContext, useState, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

interface User {
  id: string | number;
  fullName: string;
  email: string;
  userType: "jobseeker" | "employer" | "admin" | "advertiser" | "user";
  avatar?: string; // shtuar për foto profil
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (userData: Omit<User, "id"> & { password: string }) => Promise<void>;
  logout: () => void;
  updateUser: (updatedUser: User) => void; // ← SHTUAR PËR EDIT PROFIL
  loading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        // Normalizo "user" në "jobseeker"
        if (parsed.userType === "user" || !parsed.userType) {
          parsed.userType = "jobseeker";
        }
        return parsed;
      } catch {
        return null;
      }
    }
    return null;
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_URL = "http://localhost:5000/users";

  // ==================== LOGIN ====================
  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(
        `${API_URL}?email=${email}&password=${password}`
      );

      if (res.data.length === 0) {
        throw new Error("Email ose fjalëkalim i gabuar");
      }

      let loggedUser: User = res.data[0];

      // Normalizo llojin e përdoruesit
      if (loggedUser.userType === "user" || !loggedUser.userType) {
        loggedUser.userType = "jobseeker";
      }

      setUser(loggedUser);
      localStorage.setItem("user", JSON.stringify(loggedUser));

      // Redirect sipas rolit
      const redirectMap: Record<string, string> = {
        admin: "/admin",
        employer: "/employer-dashboard",
        advertiser: "/advertiser-dashboard",
        jobseeker: "/dashboard",
      };

      navigate(redirectMap[loggedUser.userType] || "/dashboard");
    } catch (err: any) {
      console.error("Login error:", err);
      setError(err.message || "Diçka shkoi gabim gjatë hyrjes");
    } finally {
      setLoading(false);
    }
  };

  // ==================== SIGNUP ====================
  const signup = async (userData: Omit<User, "id"> & { password: string }) => {
    setLoading(true);
    setError(null);

    try {
      // Kontrollo nëse email ekziston
      const existing = await axios.get(`${API_URL}?email=${userData.email}`);
      if (existing.data.length > 0) {
        throw new Error("Ky email është regjistruar më parë");
      }

      // Krijo përdoruesin
      const normalizedType =
        userData.userType === "user" ? "jobseeker" : userData.userType;

      const userRes = await axios.post(API_URL, {
        fullName: userData.fullName,
        email: userData.email,
        password: userData.password,
        userType: normalizedType,
        avatar: userData.avatar || null,
      });

      const newUser: User = {
        ...userRes.data,
        userType: normalizedType as User["userType"],
      };

      setUser(newUser);
      localStorage.setItem("user", JSON.stringify(newUser));

      // Krijo profile shtesë sipas rolit
      if (newUser.userType === "employer") {
        await axios.post("http://localhost:5000/employerProfiles", {
          userId: newUser.id.toString(),
          companyName: newUser.fullName,
          email: newUser.email,
          phone: "",
          website: "",
          location: "Tiranë, Shqipëri",
          description: "Mirë se erdhët! Plotësoni profilin tuaj.",
          logo: "",
        });
        navigate("/employer-dashboard");
      } else if (newUser.userType === "advertiser") {
        await axios.post("http://localhost:5000/advertiserProfiles", {
          userId: newUser.id.toString(),
          companyName: newUser.fullName,
          email: newUser.email,
          totalAdsCreated: 0,
          activeAds: 0,
        });
        navigate("/advertiser-dashboard");
      } else {
        navigate("/dashboard");
      }
    } catch (err: any) {
      console.error("Signup error:", err);
      setError(err.message || "Gabim gjatë regjistrimit");
    } finally {
      setLoading(false);
    }
  };

  // ==================== LOGOUT ====================
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    navigate("/login");
  };

  // ==================== UPDATE USER (PËR EDIT PROFIL) ====================
  const updateUser = (updatedUser: User) => {
    // Normalizo userType nëse është e nevojshme
    if (updatedUser.userType === "user") {
      updatedUser.userType = "jobseeker";
    }

    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
  };

  // Memoizo value për të shmangur re-render të panevojshme
  const value = useMemo(
    () => ({
      user,
      login,
      signup,
      logout,
      updateUser, // ← TANI DISPONIBËL NË TË GJITHË APP
      loading,
      error,
    }),
    [user, loading, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth duhet të përdoret brenda AuthProvider");
  }
  return context;
};
