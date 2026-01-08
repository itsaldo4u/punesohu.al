import React from "react";
import { Settings, LogOut } from "lucide-react";
import type { Tab, TabId } from "./AdminDashboard";

interface SidebarProps {
  tabs: Tab[];
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div className="w-60 bg-gray-900/95 backdrop-blur border-r border-gray-800 text-white flex flex-col">
      {/* Header - më i ngjeshur */}
      <div className="p-5 border-b border-gray-800">
        <h1 className="text-xl font-bold flex items-center">
          <Settings className="h-5 w-5 mr-2 text-blue-400" />
          Admin Panel
        </h1>
      </div>

      {/* Navigation - më kompakt */}
      <nav className="flex-1 py-3 px-2 space-y-0.5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.id
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-400 hover:bg-gray-800 hover:text-gray-100"
            }`}
          >
            <span className="mr-3">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Footer - më i ngjeshur */}
      <div className="p-3 border-t border-gray-800">
        <div className="flex items-center mb-3 px-2">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-sm font-bold">
            A
          </div>
          <div className="ml-2.5">
            <p className="text-sm font-medium">Admin User</p>
            <p className="text-xs text-gray-500">admin@platform.al</p>
          </div>
        </div>
        <button className="flex items-center w-full px-3 py-2 text-red-400 hover:text-red-300 hover:bg-gray-800 rounded-lg text-sm font-medium transition">
          <LogOut className="h-4 w-4 mr-2" />
          Dil
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
