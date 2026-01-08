// src/accounts/user/tabs/SettingsTab.tsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Bell, Moon, Lock, Save } from "lucide-react";

const SettingsTab: React.FC = () => {
  const [notify, setNotify] = useState(true);
  const [dark, setDark] = useState(false);
  const [pass, setPass] = useState("");

  return (
    <div className="space-y-6 max-w-xl">
      <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
        Cilësimet
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-6"
      >
        <label className="flex items-center justify-between cursor-pointer">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-cyan-400" />
            <span className="text-gray-300">Njoftimet me email</span>
          </div>
          <input
            type="checkbox"
            checked={notify}
            onChange={(e) => setNotify(e.target.checked)}
            className="w-5 h-5 accent-cyan-500"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer">
          <div className="flex items-center gap-3">
            <Moon className="w-5 h-5 text-purple-400" />
            <span className="text-gray-300">Dark Mode</span>
          </div>
          <input
            type="checkbox"
            checked={dark}
            onChange={(e) => setDark(e.target.checked)}
            className="w-5 h-5 accent-purple-500"
          />
        </label>

        <div>
          <label className="flex items-center gap-3 mb-2">
            <Lock className="w-5 h-5 text-pink-400" />
            <span className="text-gray-300">Ndrysho fjalëkalimin</span>
          </label>
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="••••••••"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-gray-200 focus:outline-none focus:border-cyan-400"
          />
        </div>

        <button className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-xl font-medium hover:from-cyan-600 hover:to-purple-600 transition">
          <Save className="w-5 h-5" />
          Ruaj Ndryshimet
        </button>
      </motion.div>
    </div>
  );
};

export default SettingsTab;
