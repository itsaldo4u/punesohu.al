// src/components/StatusBadge.tsx
import React from "react";

interface StatusBadgeProps {
  status?: string | null; // SHTO ? dhe | null
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  // Normalizo statusin
  const normalizedStatus = status?.toLowerCase().trim() || "unknown";

  const colors: Record<string, string> = {
    active: "bg-green-100 text-green-700",
    inactive: "bg-gray-100 text-gray-700",
    blocked: "bg-red-100 text-red-700",
    pending: "bg-yellow-100 text-yellow-700",
    approved: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
    new: "bg-blue-100 text-blue-700",
    reviewed: "bg-purple-100 text-purple-700",
    interview: "bg-orange-100 text-orange-700",
    hired: "bg-green-100 text-green-700",
    completed: "bg-gray-100 text-gray-700",
    closed: "bg-gray-100 text-gray-700",
  };

  const displayText =
    normalizedStatus === "unknown"
      ? "Panjohur"
      : normalizedStatus.charAt(0).toUpperCase() + normalizedStatus.slice(1);

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${
        colors[normalizedStatus] || "bg-gray-100 text-gray-700"
      }`}
    >
      {displayText}
    </span>
  );
};

export default StatusBadge;
