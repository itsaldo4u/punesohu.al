// src/pages/SponsoredPage.tsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, TrendingUp, ArrowRight, Megaphone } from "lucide-react";
import type { AdPlan } from "../../types";

const SponsoredPage: React.FC = () => {
  const navigate = useNavigate();
  const [plans, setPlans] = useState<AdPlan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await fetch("http://localhost:5000/adPlans");
        if (!res.ok) throw new Error("Failed to fetch plans");
        const data: AdPlan[] = await res.json();

        const sorted = [...data].sort((a, b) => {
          if (a.order !== undefined && b.order !== undefined) {
            return a.order - b.order;
          }
          if (a.order !== undefined) return -1;
          if (b.order !== undefined) return 1;
          if (a.popular && !b.popular) return -1;
          if (!a.popular && b.popular) return 1;
          return a.price - b.price;
        });

        setPlans(sorted);
      } catch (error) {
        console.error("Error fetching ad plans:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  const handlePlanClick = () => {
    navigate("/signup?type=advertiser");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-xl">
        Duke ngarkuar planet e reklamave...
      </div>
    );
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-black via-slate-950 to-pink-950 text-white">
      {/* Background Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex p-3 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl shadow-xl shadow-pink-500/30 mb-4">
            <Megaphone className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Reklama Sponsored
          </h2>
          <p className="mt-4 text-sm md:text-base text-gray-400 max-w-2xl mx-auto">
            Arrini mijëra kërkues pune çdo ditë dhe rrisni dukshmërinë e
            biznesit tuaj.
          </p>
        </div>

        {/* Plans Grid – më të vogla dhe më kompakte */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {plans.map((plan, i) => (
            <div
              key={plan.id}
              className={`relative bg-white/5 backdrop-blur-xl border rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300 ${
                plan.popular ? "border-purple-400/50" : "border-white/10"
              }`}
              style={{ animation: `fadeInUp 0.6s ease-out ${i * 0.15}s both` }}
            >
              {/* Badge "MË E ZGJEDHUR" */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                  MË E ZGJEDHUR
                </div>
              )}

              {/* Ikona */}
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${plan.gradientFrom} ${plan.gradientTo} mb-4 shadow-lg`}
              >
                <TrendingUp className="h-6 w-6 text-white" />
              </div>

              {/* Emri i planit */}
              <h3 className="text-lg font-semibold text-white mb-2">
                {plan.name}
              </h3>

              {/* Çmimi me € – madhësi më e vogël */}
              <div className="flex items-end justify-center gap-1 mb-4">
                <span className="text-3xl font-bold text-white">
                  {plan.price}
                </span>
                <span className="text-xl text-gray-300">€</span>
                <span className="text-sm text-gray-400 mb-0.5">
                  {plan.period}
                </span>
              </div>

              {/* Veçoritë – më të vogla dhe të thjeshta */}
              <ul className="space-y-2 text-xs text-gray-300 mb-6">
                {plan.features.map((feature, j) => (
                  <li
                    key={j}
                    className="flex items-center gap-2 justify-center"
                  >
                    <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Butoni – më i vogël */}
              <button
                onClick={handlePlanClick}
                className={`w-full py-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 ${
                  plan.popular
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover:shadow-purple-500/40"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                Zgjidh {plan.name}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* CTA opsionale në fund */}
        <div className="text-center mt-16">
          <p className="text-gray-400 text-sm">
            Keni pyetje? Na kontaktoni në{" "}
            <a
              href="mailto:info@punekerkues.al"
              className="text-cyan-400 hover:underline"
            >
              info@punekerkues.al
            </a>
          </p>
        </div>
      </div>

      {/* Animacioni */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default SponsoredPage;
