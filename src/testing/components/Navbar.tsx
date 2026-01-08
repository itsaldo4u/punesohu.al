// src/components/Navbar.tsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Briefcase, Menu, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { user, logout } = useAuth();

  // Funksion për të fshehur navbar-in kur scroll down
  const controlNavbar = () => {
    if (window.scrollY > lastScrollY && window.scrollY > 100) {
      setShow(false);
    } else {
      setShow(true);
    }
    setLastScrollY(window.scrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  // Funksion ndihmës për të marrë URL-në dhe emrin e duhur të Dashboard-it
  const getDashboardInfo = () => {
    if (!user) return { path: "/", label: "Dashboard" };

    switch (user.userType) {
      case "admin":
        return { path: "/admin", label: "Paneli Admin" };
      case "employer":
        return { path: "/employer-dashboard", label: "Paneli Punëdhënës" };
      default:
        return { path: "/dashboard", label: "Dashboard" };
    }
  };

  const dashboard = getDashboardInfo();

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-500 ease-in-out
        ${show ? "translate-y-0" : "-translate-y-full"}
      `}
    >
      {/* Glass Background */}
      <div className="bg-white/5 backdrop-blur-xl border-b border-white/10 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center group transition-all duration-300"
            >
              <div className="relative">
                <Briefcase className="h-7 w-7 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                <div className="absolute inset-0 blur-xl bg-cyan-400 opacity-0 group-hover:opacity-50 transition-opacity" />
              </div>
              <span className="ml-2 text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Punësohu.al
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              <Link
                to="/about-us"
                className="relative px-4 py-2 text-sm font-medium text-gray-300 hover:text-cyan-300 transition-all duration-300 overflow-hidden group"
              >
                Rreth Nesh
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </Link>

              <Link
                to="/jobs"
                className="relative px-4 py-2 text-sm font-medium text-gray-300 hover:text-cyan-300 transition-all duration-300 overflow-hidden group"
              >
                Oferta Pune
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </Link>

              {/* Kur është i kyçur */}
              {user ? (
                <>
                  <Link
                    to={dashboard.path}
                    className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-medium rounded-xl shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300"
                  >
                    {dashboard.label}
                  </Link>
                  <button
                    onClick={logout}
                    className="ml-2 px-4 py-2 border border-pink-500/50 text-pink-400 text-sm font-medium rounded-xl hover:bg-pink-500/10 hover:text-pink-300 transition-all duration-300"
                  >
                    Dil
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-medium rounded-xl shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="ml-2 px-5 py-2 border border-cyan-500/50 text-cyan-400 text-sm font-medium rounded-xl hover:bg-cyan-500/10 hover:text-cyan-300 transition-all duration-300"
                  >
                    Regjistrohu
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg text-gray-400 hover:text-cyan-300 hover:bg-white/5 transition-all duration-300"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu – Glass Panel */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white/5 backdrop-blur-xl border-t border-white/10 shadow-2xl">
            <div className="px-4 py-3 space-y-1">
              <Link
                to="/jobs"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-gray-300 hover:text-cyan-300 hover:bg-white/5 rounded-lg transition-all duration-300"
              >
                Oferta Pune
              </Link>

              {user ? (
                <>
                  <Link
                    to={dashboard.path}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 text-sm font-medium text-cyan-300 hover:bg-white/5 rounded-lg transition-all duration-300"
                  >
                    {dashboard.label}
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 text-sm font-medium text-pink-400 hover:text-pink-300 hover:bg-pink-500/10 rounded-lg transition-all duration-300"
                  >
                    Dil
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 text-sm font-medium text-gray-300 hover:text-cyan-300 hover:bg-white/5 rounded-lg transition-all duration-300"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 text-sm font-medium text-gray-300 hover:text-cyan-300 hover:bg-white/5 rounded-lg transition-all duration-300"
                  >
                    Regjistrohu
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
