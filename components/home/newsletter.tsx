"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Send, Check, Gift, Bell, Tag } from "lucide-react";

export function Newsletter() {
  const [email,    setEmail]    = useState("");
  const [status,   setStatus]   = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    await new Promise((r) => setTimeout(r, 1500)); // simulate API
    setStatus("success");
    setEmail("");
  };

  const PERKS = [
    { icon: Tag,  text: "Exclusive member-only discounts" },
    { icon: Bell, text: "First to know about flash sales"  },
    { icon: Gift, text: "₹200 off on your first order"    },
  ];

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 bg-amber-500/20 border border-amber-500/30 rounded-2xl mb-5">
            <Mail className="w-7 h-7 text-amber-400" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-3">
            Get the best deals{" "}
            <span className="text-amber-400">first.</span>
          </h2>
          <p className="text-zinc-400 text-base max-w-xl mx-auto">
            Join 2 lakh+ shoppers. Exclusive discounts, new launches, and personalised deals — straight to your inbox.
          </p>
        </motion.div>

        {/* Perks */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-10"
        >
          {PERKS.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2.5 text-zinc-300 text-sm">
              <div className="w-7 h-7 bg-amber-500/20 rounded-lg flex items-center justify-center shrink-0">
                <Icon className="w-3.5 h-3.5 text-amber-400" />
              </div>
              {text}
            </div>
          ))}
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="max-w-lg mx-auto"
        >
          {status === "success" ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-4 py-8"
            >
              <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center shadow-xl shadow-emerald-500/30">
                <Check className="w-8 h-8 text-white" />
              </div>
              <div className="text-center">
                <p className="text-white font-black text-xl mb-1">You re in! 🎉</p>
                <p className="text-zinc-400 text-sm">Check your inbox for your ₹200 welcome coupon.</p>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErrorMsg(""); }}
                  placeholder="Enter your email address"
                  className={`w-full h-14 pl-11 pr-4 rounded-2xl bg-white/10 border text-white placeholder:text-zinc-500 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all ${
                    errorMsg ? "border-red-500/60" : "border-white/20 focus:border-amber-500/60"
                  }`}
                />
                {errorMsg && <p className="absolute -bottom-5 left-0 text-[11px] text-red-400">{errorMsg}</p>}
              </div>
              <motion.button
                type="submit"
                disabled={status === "loading"}
                whileTap={{ scale: 0.96 }}
                className="h-14 px-7 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-black rounded-2xl text-sm flex items-center justify-center gap-2 shadow-xl shadow-amber-500/30 disabled:opacity-70 transition-all whitespace-nowrap sm:w-auto"
              >
                {status === "loading" ? (
                  <span className="w-4 h-4 border-2 border-zinc-900/30 border-t-zinc-900 rounded-full animate-spin" />
                ) : (
                  <><Send className="w-4 h-4" /> Subscribe Free</>
                )}
              </motion.button>
            </form>
          )}
          <p className="text-center text-[11px] text-zinc-600 mt-4">
            No spam. Unsubscribe anytime. We respect your privacy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}