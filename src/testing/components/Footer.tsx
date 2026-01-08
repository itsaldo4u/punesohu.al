// src/components/Footer.tsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  ChevronUp,
} from "lucide-react";
import TermsModal from "./TermsModal";

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const [isTermsOpen, setIsTermsOpen] = useState(false);

  const footerLinks = [
    {
      title: "Për ne",
      links: [
        { label: "Rreth Punësohu.al", to: "/about-us" },
        { label: "Kontakt", to: "/contact" },
        { label: "Politika e privatësisë", to: "#", isModal: true },
      ],
    },
    {
      title: "Shërbime",
      links: [
        { label: "Oferta pune", to: "/jobs" },
        { label: "Krijo CV", to: "/dashboard/cv-builder" },
        { label: "Blog", to: "/blog" },
      ],
    },
    {
      title: "Kompani",
      links: [
        { label: "Partnerët tanë", to: "/partners" },
        { label: "Reklamo me ne", to: "/sponsored" },
        { label: "Përpunues të të dhënave", to: "/gdpr" },
      ],
    },
  ];

  return (
    <footer className="relative bg-gradient-to-t from-slate-950 via-indigo-950 to-purple-950 overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(cyan 1px, transparent 1px),
              linear-gradient(90deg, cyan 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
            animation: "grid-move 25s linear infinite reverse",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-10 items-start">
          {/* Brand & Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <Link to="/" className="flex items-center group">
              <div className="relative">
                <Briefcase className="h-8 w-8 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                <div className="absolute inset-0 blur-xl bg-cyan-400 opacity-0 group-hover:opacity-60 transition-opacity" />
              </div>
              <span className="ml-2 text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Punësohu.al
              </span>
            </Link>
            <p className="text-gray-400 text-sm max-w-xs">
              Platforma kryesore në Shqipëri për lidhjen e talenteve me
              mundësitë reale të punësimit.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-gray-400 hover:text-cyan-300 hover:border-cyan-500/50 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Link Columns */}
          {footerLinks.map((col, colIdx) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: colIdx * 0.1 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-white">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.isModal ? (
                      <button
                        type="button"
                        onClick={() => setIsTermsOpen(true)}
                        className="text-sm text-gray-400 hover:text-cyan-300 transition-colors"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <Link
                        to={link.to}
                        className={`text-sm transition-colors ${
                          link.label === "Reklamo me ne"
                            ? "text-pink-400 font-medium hover:text-pink-300"
                            : "text-gray-400 hover:text-cyan-300"
                        }`}
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-white">Na kontakto</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400" />
                <a href="mailto:info@punsohu.al">info@punsohu.al</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-cyan-400" />
                <a href="tel:+355691234567">+355 69 123 4567</a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>Tiranë, Shqipëri</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

        {/* Bottom bar – KREJTËSISHT E PAPREKUR SIÇ E KISHE TI */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} Punësohu.al. Të gjitha të drejtat e
            rezervuara.
          </p>
          <button
            onClick={scrollToTop}
            className="mt-4 md:mt-0 flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <ChevronUp className="w-4 h-4" />
            Kthehu lart
          </button>
        </div>
      </div>

      {/* MODALI I TERMAVE DHE PRIVATËSISË – SHTOHET KËTU */}
      <TermsModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
        initialTab="privacy"
      />

      <style>{`
        @keyframes grid-move {
          0% { background-position: 0 0; }
          100% { background-position: 60px 60px; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
