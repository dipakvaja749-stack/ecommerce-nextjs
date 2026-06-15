"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const REVIEWS = [
  { id: 1, name: "Priya Sharma",    location: "Mumbai",    rating: 5, avatar: "👩", verified: true, date: "2 days ago",    product: "iPhone 15 Pro",        review: "Absolutely stunning phone! The camera quality is out of this world. Fast delivery and genuine product. Will buy again." },
  { id: 2, name: "Rahul Mehta",     location: "Bangalore", rating: 5, avatar: "👨", verified: true, date: "1 week ago",    product: "Sony WH-1000XM5",      review: "Best headphones I've ever owned. The noise cancellation is incredible. Aurum delivered in just 2 days — amazing!" },
  { id: 3, name: "Ananya Patel",    location: "Delhi",     rating: 4, avatar: "👩", verified: true, date: "3 days ago",    product: "Nike Air Force 1",     review: "Authentic product, great fit. Exactly as shown. The cashback offer was a nice surprise. Highly recommend Aurum." },
  { id: 4, name: "Vikram Singh",    location: "Hyderabad", rating: 5, avatar: "🧑", verified: true, date: "5 days ago",    product: "MacBook Pro M3",       review: "Smooth purchase, secured packaging, and the laptop is a beast. Free EMI made it affordable. 10/10 experience!" },
  { id: 5, name: "Deepa Nair",      location: "Chennai",   rating: 5, avatar: "👩", verified: true, date: "2 weeks ago",   product: "Dyson V15 Detect",     review: "Returns process was seamless when I needed a replacement. Customer service is top-notch. Love shopping here." },
  { id: 6, name: "Arjun Kapoor",    location: "Kolkata",   rating: 4, avatar: "👨", verified: true, date: "4 days ago",    product: "boAt Airdopes 141",    review: "Great value for money. Super fast shipping to Kolkata! The product quality exceeded my expectations." },
];

function ReviewCard({ r, active }: { r: typeof REVIEWS[0]; active?: boolean }) {
  return (
    <div className={`bg-white rounded-3xl p-6 border transition-all duration-300 ${active ? "border-amber-200 shadow-2xl scale-105" : "border-zinc-100 shadow-sm"}`}>
      <div className="flex items-start gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={`w-4 h-4 ${i < r.rating ? "fill-amber-400 text-amber-400" : "text-zinc-200 fill-zinc-200"}`} />
        ))}
      </div>

      <div className="relative mb-4">
        <Quote className="absolute -top-1 -left-1 w-5 h-5 text-amber-200" />
        <p className="text-zinc-700 text-sm leading-relaxed pl-5 line-clamp-4">{r.review}</p>
      </div>

      <div className="border-t border-zinc-50 pt-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center text-xl border-2 border-white shadow-sm">
            {r.avatar}
          </div>
          <div>
            <p className="font-bold text-zinc-900 text-sm">{r.name}</p>
            <p className="text-[10px] text-zinc-400">{r.location} · {r.date}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-zinc-400">Purchased</p>
          <p className="text-[10px] font-bold text-zinc-600 truncate max-w-[90px]">{r.product}</p>
          {r.verified && <span className="text-[9px] text-emerald-600 font-bold">✓ Verified</span>}
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const ref     = useRef(null);
  const inView  = useInView(ref, { once: true, margin: "-80px" });

  const visible = [
    REVIEWS[current % REVIEWS.length],
    REVIEWS[(current + 1) % REVIEWS.length],
    REVIEWS[(current + 2) % REVIEWS.length],
  ];

  return (
    <section ref={ref} className="py-16 bg-zinc-50 border-y border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="grid grid-cols-3 md:grid-cols-3 gap-4 mb-12"
        >
          {[
            { value: "4.8★", label: "Average Rating", sub: "Based on 2.4L+ reviews" },
            { value: "98%",  label: "Satisfaction Rate", sub: "Would recommend us" },
            { value: "2L+",  label: "Happy Customers", sub: "Across India" },
          ].map((s) => (
            <div key={s.label} className="text-center bg-white rounded-2xl p-5 border border-zinc-100 shadow-sm">
              <p className="text-3xl sm:text-4xl font-black text-zinc-900 mb-1">{s.value}</p>
              <p className="text-sm font-bold text-zinc-700">{s.label}</p>
              <p className="text-xs text-zinc-400 mt-0.5">{s.sub}</p>
            </div>
          ))}
        </motion.div>

        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-2">What customers say</p>
            <h2 className="text-3xl sm:text-4xl font-black text-zinc-900">Real Reviews, Real People</h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrent((c) => (c - 1 + REVIEWS.length) % REVIEWS.length)}
              className="w-10 h-10 bg-white border border-zinc-200 hover:border-amber-300 rounded-full flex items-center justify-center transition-all hover:shadow-md"
            >
              <ChevronLeft className="w-5 h-5 text-zinc-600" />
            </button>
            <button
              onClick={() => setCurrent((c) => (c + 1) % REVIEWS.length)}
              className="w-10 h-10 bg-amber-500 hover:bg-amber-400 rounded-full flex items-center justify-center transition-all shadow-lg shadow-amber-200"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {visible.map((r, i) => (
              <motion.div
                key={`${r.id}-${current}`}
                initial={{ opacity: 0, x: 40, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ delay: i * 0.06 }}
              >
                <ReviewCard r={r} active={i === 1} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}