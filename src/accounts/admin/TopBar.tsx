// components/admin/TopBar.tsx
import React, { useState } from "react";
import { Bell } from "lucide-react";

interface TopBarProps {
  activeTabLabel: string;
  notifications: string[];
}

const TopBar: React.FC<TopBarProps> = ({ activeTabLabel, notifications }) => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <div>
      <div>
        <h2 className="text-2xl font-bold text-gray-800">{activeTabLabel}</h2>
        <p className="text-sm text-gray-500">
          Kontrollo dhe menaxho platformën
        </p>
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition relative"
          >
            <Bell className="h-6 w-6" />
            {notifications.length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            )}
          </button>

          {showNotifications && notifications.length > 0 && (
            <div className="absolute right-0 mt-2 w-64 bg-white shadow-lg rounded-lg p-2 z-10 border border-gray-200">
              <div className="text-xs font-semibold text-gray-700 px-2 py-1 border-b">
                Njoftimet ({notifications.length})
              </div>
              {notifications.map((notif, i) => (
                <p
                  key={i}
                  className="text-sm py-2 px-2 hover:bg-gray-50 rounded"
                >
                  {notif}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Admin Badge */}
        <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg shadow-md">
          <div className="w-8 h-8 bg-white bg-opacity-30 rounded-full flex items-center justify-center font-bold">
            A
          </div>
          <span className="font-medium">Admin</span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
