// src/pages/Contact.tsx
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import toast from "react-hot-toast";
import axios from "axios";

import { Mail, MapPin, Send, Briefcase } from "lucide-react";
import type { ContactMessage } from "../types";

const contactSchema = z.object({
  name: z.string().min(2, "Emri shumë i shkurtër"),
  email: z.string().email("Email i pavlefshëm"),
  subject: z.string().min(5, "Subjekti shumë i shkurtër"),
  message: z.string().min(10, "Mesazhi shumë i shkurtër"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      const newMessage: Omit<ContactMessage, "id" | "createdAt"> = {
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
      };

      await axios.post("http://localhost:5000/contact", {
        ...newMessage,
        createdAt: new Date().toISOString(),
      });

      toast.success("Mesazhi u dërgua me sukses! Do të kthehemi shpejt", {
        duration: 5000,
        icon: "Envelope",
      });
      reset();
    } catch (error) {
      toast.error("Diçka shkoi keq. Provo përsëri.");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-black via-slate-950 to-indigo-950 pt-20 pb-12 px-4">
      <div className="grid md:grid-cols-2 w-full max-w-4xl gap-0 rounded-2xl overflow-hidden shadow-2xl">
        {/* LEFT – Brand */}
        <div className="bg-gradient-to-br from-cyan-600/20 to-purple-600/20 backdrop-blur-xl p-8 flex flex-col justify-center items-center text-center space-y-5">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="p-4 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-xl shadow-lg"
          >
            <Briefcase className="h-11 w-11 text-white" />
          </motion.div>

          <div>
            <h1 className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Punësohu.al
            </h1>
            <p className="text-sm text-gray-400 mt-2">
              Na kontakto në çdo kohë
            </p>
          </div>

          <div className="space-y-3 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>punesohu@job.al</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-purple-400" />
              <span>Tiranë, Shqipëri</span>
            </div>
          </div>
        </div>

        {/* RIGHT – Form */}
        <div className="bg-white/5 backdrop-blur-xl p-8">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-white mb-5">Na Kontakto</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <input
                {...register("name")}
                placeholder="Emri"
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition text-sm"
                disabled={isSubmitting}
              />
              {errors.name && (
                <p className="text-pink-400 text-xs mt-1">
                  {errors.name.message}
                </p>
              )}

              <input
                {...register("email")}
                type="email"
                placeholder="Email"
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition text-sm"
                disabled={isSubmitting}
              />
              {errors.email && (
                <p className="text-pink-400 text-xs mt-1">
                  {errors.email.message}
                </p>
              )}

              <input
                {...register("subject")}
                placeholder="Subjekti"
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400/30 transition text-sm"
                disabled={isSubmitting}
              />

              <textarea
                {...register("message")}
                rows={4}
                placeholder="Mesazhi juaj..."
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400/30 transition resize-none text-sm"
                disabled={isSubmitting}
              />
              {errors.message && (
                <p className="text-pink-400 text-xs mt-1">
                  {errors.message.message}
                </p>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-600 text-white font-semibold rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all disabled:opacity-60"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Dërgo <Send className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </form>

            <p className="text-center text-xs text-gray-500 mt-5">
              Ose na shkruaj direkt në{" "}
              <a
                href="mailto:hello@jobboard.al"
                className="text-cyan-400 hover:underline"
              >
                punesohu@job.al
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
