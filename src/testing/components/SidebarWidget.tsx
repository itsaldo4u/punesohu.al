// src/testing/components/SidebarWidget.tsx
import React from "react";
import { motion } from "framer-motion";

interface SidebarWidgetProps {
  title: string;
  children: React.ReactNode;
}

const SidebarWidget: React.FC<SidebarWidgetProps> = ({ title, children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="group"
    >
      <div
        className={`
          relative bg-white/5 backdrop-blur-xl border border-white/10 
          rounded-2xl p-5 shadow-xl overflow-hidden
          transition-all duration-300
          hover:bg-white/10 hover:border-cyan-500/30 
          hover:shadow-cyan-500/20
        `}
      >
        {/* Gradient Glow (nën titull) */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <h3 className="text-base font-bold text-white mb-4 tracking-wide">
          {title}
        </h3>

        <div className="space-y-1">{children}</div>
      </div>
    </motion.div>
  );
};

export default SidebarWidget;
