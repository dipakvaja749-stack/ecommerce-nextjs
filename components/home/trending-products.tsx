"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, Heart, Star, ArrowRight } from "lucide-react";

interface TrendProduct {
  id: number; name: string; brand: string;
  price: number; original?: number;
  rating: number; emoji: string; hoverEmoji: string;
  tag: string; tagColor: string;
}

const TRENDING: TrendProduct[] = [
  { id: 1, name: "AirPods Pro 2nd Gen",   brand: "Apple",   price: 24900, original: 26900, rating: 4.9, emoji: "🎧", hoverEmoji: "✨", tag: "#1 Trending",   tagColor: "bg-amber-500" },
  { id: 2, name: "iPad Air M1",           brand: "Apple",   price: 54900, original: 59900, rating: 4.8, emoji: "📱", hoverEmoji: "🌟", tag: "Hot",           tagColor: "bg-red-500"   },
  { id: 3, name: "Adidas Ultraboost 22",  brand: "Adidas",  price: 12999, original: 15999, rating: 4.6, emoji: "👟", hoverEmoji: "🔥", tag: "Best Seller",   tagColor: "bg-blue-500"  },
  { id: 4, name: "Instax Mini 12",        brand: "Fujifilm",price: 5999,  original: 7500,  rating: 4.5, emoji: "📸", hoverEmoji: "💫", tag: "Rising Fast",   tagColor: "bg-pink-500"  },
  { id: 5, name: "Kindle Scribe",         brand: "Amazon",  price: 29999, original: 34999, rating: 4.7, emoji: "📝", hoverEmoji: "⭐", tag: "Editor's Pick", tagColor: "bg-emerald-500"},
  { id: 6, name: "Bose QuietComfort 45",  brand: "Bose",    price: 26900, original: 32000, rating: 4.7, emoji: "🎵", hoverEmoji: "🎶", tag: "Trending",      tagColor: "bg-purple-500" },
];

function TrendCard({ p }: { p: TrendProduct }) {
  const [hovered, setHovered] = useState(false);
  const [wished,  setWished]  = useState(false);

  const disc = p.original ? Math.round((1 - p.price / p.original) * 100) : null;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative bg-white rounded-3xl border border-zinc-100 hover:border-zinc-200 hover:shadow-2xl overflow-hidden transition-all duration-300"
    >
      {/* Tag */}
      <div className={`absolute top-3 left-3 z-10 ${p.tagColor} text-white text-[10px] font-black px-2.5 py-1 rounded-lg flex items-center gap-1`}>
        <TrendingUp className="w-2.5 h-2.5" /> {p.tag}
      </div>

      {/* Wishlist */}
      <button
        onClick={() => setWished((w) => !w)}
        className="absolute top-3 right-3 z-10 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full shadow flex items-center justify-center border border-zinc-100 hover:scale-110 transition-all"
      >
        <Heart className={`w-3.5 h-3.5 ${wished ? "fill-red-500 text-red-500" : "text-zinc-400"}`} />
      </button>

      {/* Image */}
      <div className="h-56 bg-gradient-to-br from-zinc-50 to-zinc-100 flex items-center justify-center relative overflow-hidden">
        <motion.span
          animate={{ scale: hovered ? 0 : 1, opacity: hovered ? 0 : 1, rotate: hovered ? -15 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-[100px] absolute select-none"
        >
          {p.emoji}
        </motion.span>
        <motion.span
          animate={{ scale: hovered ? 1 : 0, opacity: hovered ? 1 : 0, rotate: hovered ? 0 : 15 }}
          transition={{ duration: 0.3 }}
          className="text-[100px] absolute select-none"
        >
          {p.hoverEmoji}
        </motion.span>

        {disc && (
          <div className="absolute bottom-3 right-3 bg-red-500 text-white text-xs font-black px-2 py-1 rounded-lg">
            -{disc}%
          </div>
        )}
      </div>

      <div className="p-5">
        <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider mb-1">{p.brand}</p>
        <h3 className="font-bold text-zinc-900 text-sm mb-2 leading-snug">{p.name}</h3>

        <div className="flex items-center gap-1 mb-4">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-3 h-3 ${i < Math.floor(p.rating) ? "fill-amber-400 text-amber-400" : "text-zinc-200 fill-zinc-200"}`} />
            ))}
          </div>
          <span className="text-xs text-zinc-500 ml-0.5">{p.rating}</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-black text-zinc-900">₹{p.price.toLocaleString()}</span>
            {p.original && <span className="text-xs text-zinc-400 line-through ml-1.5">₹{p.original.toLocaleString()}</span>}
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="w-9 h-9 bg-zinc-900 hover:bg-amber-500 text-white rounded-xl flex items-center justify-center transition-all"
          >
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export function TrendingProducts() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-2 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5" /> Right now
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-zinc-900">Trending Products</h2>
          <p className="text-zinc-500 text-sm mt-1.5">What everyone s buying this week</p>
        </div>
        <a href="/trending" className="hidden sm:block text-sm font-bold text-amber-600 hover:text-amber-700">See All →</a>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {TRENDING.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.07 }}
          >
            <TrendCard p={p} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}