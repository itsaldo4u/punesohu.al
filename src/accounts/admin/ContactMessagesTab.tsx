// src/components/admin/ContactMessagesTab.tsx
import React, { useState, useEffect } from "react";
import { Mail, Calendar, Trash2, CheckCircle } from "lucide-react";
import { format } from "date-fns";
import type { ContactMessage } from "../../types";

export const ContactMessagesTab: React.FC = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await fetch("http://localhost:5000/contact");
      const data = await res.json();
      // Rendit nga më i ri te më i vjetër
      setMessages(data.sort((a: any, b: any) => b.id - a.id));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id: number) => {
    await fetch(`http://localhost:5000/contact/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read: true }),
    });
    fetchMessages();
  };

  const deleteMessage = async (id: number) => {
    if (!confirm("A je i sigurt që do ta fshish këtë mesazh?")) return;
    await fetch(`http://localhost:5000/contact/${id}`, { method: "DELETE" });
    fetchMessages();
  };

  if (loading) {
    return (
      <div className="text-center py-12 text-gray-400">
        Duke ngarkuar mesazhet...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Mesazhet nga Kontakti</h2>
        <div className="text-sm text-gray-400">
          Total:{" "}
          <span className="text-cyan-400 font-bold">{messages.length}</span>
        </div>
      </div>

      {messages.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <Mail className="w-16 h-16 mx-auto mb-4 opacity-30" />
          <p>Nuk ka mesazhe ende</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`bg-white/5 backdrop-blur-lg border ${
                !msg.read ? "border-cyan-500/50" : "border-white/10"
              } rounded-xl p-6 hover:bg-white/10 transition-all`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-semibold text-white flex items-center gap-2">
                    {!msg.read && (
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                    )}
                    {msg.name}
                  </h4>
                  <p className="text-sm text-gray-400">{msg.email}</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Calendar className="w-4 h-4" />
                  {format(new Date(msg.createdAt), "dd MMM yyyy, HH:mm")}
                </div>
              </div>

              <p className="font-medium text-cyan-300 mb-2">{msg.subject}</p>
              <p className="text-gray-300 text-sm leading-relaxed">
                {msg.message}
              </p>

              <div className="flex gap-3 mt-5">
                {!msg.read && (
                  <button
                    onClick={() => markAsRead(msg.id)}
                    className="flex items-center gap-2 px-4 py-2 bg-cyan-600/20 hover:bg-cyan-600/40 border border-cyan-500/50 rounded-lg text-cyan-300 text-sm transition"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Shëno si të lexuar
                  </button>
                )}
                <button
                  onClick={() => deleteMessage(msg.id)}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600/20 hover:bg-red-600/40 border border-red-500/50 rounded-lg text-red-300 text-sm transition"
                >
                  <Trash2 className="w-4 h-4" />
                  Fshi
                </button>
                <a
                  href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(
                    msg.subject
                  )}`}
                  className="ml-auto px-4 py-2 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white text-sm font-medium rounded-lg transition"
                >
                  Përgjigju
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
