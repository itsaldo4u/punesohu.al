// src/components/admin/UsersTab.tsx - FIXED VERSION
import React, { useState, useEffect } from "react";
import { Search, Edit2, Trash2, UserCheck, UserX } from "lucide-react";
import type { User } from "../../types";



interface UsersTabProps {
  onModalOpen: (type: "edit" | "delete", id: string) => void;
}

export const UsersTab: React.FC<UsersTabProps> = ({ onModalOpen }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/users");
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleBlockUser = async (
    userId: string | number,
    currentBlocked: boolean
  ) => {
    try {
      await fetch(`http://localhost:5000/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blocked: !currentBlocked }),
      });
      await fetchUsers();
    } catch (error) {
      console.error("Error toggling block:", error);
    }
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || user.userType === filterType;
    return matchesSearch && matchesType;
  });

  const stats = {
    total: users.length,
    jobseekers: users.filter((u) => u.userType === "jobseeker").length,
    employers: users.filter((u) => u.userType === "employer").length,
    advertisers: users.filter((u) => u.userType === "advertiser").length,
    blocked: users.filter((u) => u.blocked).length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl text-gray-400">
          Duke u ngarkuar përdoruesit...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-blue-500/20 border border-blue-400/30 rounded-lg p-4">
          <p className="text-blue-300 text-sm">Total</p>
          <p className="text-2xl font-bold text-white">{stats.total}</p>
        </div>
        <div className="bg-green-500/20 border border-green-400/30 rounded-lg p-4">
          <p className="text-green-300 text-sm">Kërkues</p>
          <p className="text-2xl font-bold text-white">{stats.jobseekers}</p>
        </div>
        <div className="bg-purple-500/20 border border-purple-400/30 rounded-lg p-4">
          <p className="text-purple-300 text-sm">Punëdhënës</p>
          <p className="text-2xl font-bold text-white">{stats.employers}</p>
        </div>
        <div className="bg-pink-500/20 border border-pink-400/30 rounded-lg p-4">
          <p className="text-pink-300 text-sm">Reklamues</p>
          <p className="text-2xl font-bold text-white">{stats.advertisers}</p>
        </div>
        <div className="bg-red-500/20 border border-red-400/30 rounded-lg p-4">
          <p className="text-red-300 text-sm">Bllokuar</p>
          <p className="text-2xl font-bold text-white">{stats.blocked}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-4 rounded-xl flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[200px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Kërko përdorues..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
            />
          </div>
        </div>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="bg-white/5 border border-white/10 text-white px-4 py-2 rounded-lg focus:border-purple-500 focus:outline-none"
        >
          <option value="all">Të gjithë</option>
          <option value="jobseeker">Kërkues pune</option>
          <option value="employer">Punëdhënës</option>
          <option value="advertiser">Reklamues</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="bg-white/5 backdrop-blur-lg rounded-xl shadow-2xl overflow-hidden border border-white/10">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <tr>
              <th className="px-6 py-4 text-left font-bold">Emri</th>
              <th className="px-6 py-4 text-left font-bold">Email</th>
              <th className="px-6 py-4 text-left font-bold">Tipi</th>
              <th className="px-6 py-4 text-left font-bold">Statusi</th>
              <th className="px-6 py-4 text-center font-bold">Aksione</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-12 text-gray-400">
                  Nuk u gjetën përdorues
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-white/5 transition">
                  <td className="px-6 py-4 font-medium text-white">
                    {user.fullName}
                  </td>
                  <td className="px-6 py-4 text-gray-300 text-sm">
                    {user.email}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        user.userType === "admin"
                          ? "bg-red-500/20 text-red-300 border border-red-400/30"
                          : user.userType === "employer"
                          ? "bg-purple-500/20 text-purple-300 border border-purple-400/30"
                          : user.userType === "advertiser"
                          ? "bg-pink-500/20 text-pink-300 border border-pink-400/30"
                          : "bg-blue-500/20 text-blue-300 border border-blue-400/30"
                      }`}
                    >
                      {user.userType === "jobseeker"
                        ? "Kërkues"
                        : user.userType === "employer"
                        ? "Punëdhënës"
                        : user.userType === "advertiser"
                        ? "Reklamues"
                        : "Admin"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        user.blocked
                          ? "bg-red-500/20 text-red-300 border border-red-400/30"
                          : "bg-green-500/20 text-green-300 border border-green-400/30"
                      }`}
                    >
                      {user.blocked ? "Bllokuar" : "Aktiv"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-3">
                      <button
                        onClick={() =>
                          toggleBlockUser(user.id, user.blocked || false)
                        }
                        className={`${
                          user.blocked
                            ? "text-green-400 hover:text-green-300"
                            : "text-red-400 hover:text-red-300"
                        } transition`}
                        title={user.blocked ? "Çblloko" : "Blloko"}
                      >
                        {user.blocked ? (
                          <UserCheck className="w-5 h-5" />
                        ) : (
                          <UserX className="w-5 h-5" />
                        )}
                      </button>
                      <button
                        onClick={() => onModalOpen("edit", String(user.id))}
                        className="text-blue-400 hover:text-blue-300 transition"
                        title="Edito"
                      >
                        <Edit2 className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => onModalOpen("delete", String(user.id))}
                        className="text-gray-400 hover:text-red-400 transition"
                        title="Fshi"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
