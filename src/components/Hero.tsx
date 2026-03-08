"use client";

import { motion } from "framer-motion";
import { Tractor, Wheat, Hammer, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl mb-16 shadow-2xl">
      {/* Background with Tailwind Class instead of Inline Style */}
      <div className="relative h-125 bg-[url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854')] bg-cover bg-center flex items-center">
        
        {/* Gradient Overlay for better text contrast */}
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent"></div>

        {/* Content Content */}
        <div className="relative z-10 px-8 md:px-16 text-white max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl font-extrabold mb-4 tracking-tight">
              AgriTools<span className="text-green-500">.pk</span> 🚜
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Empowering Pakistani farmers with next-generation machinery. 
              From heavy-duty tractors to precision hand tools.
            </p>
            
            <div className="flex gap-4">
              <button className="bg-green-600 hover:bg-green-700 hover:scale-105 transition-all px-8 py-4 rounded-xl font-bold flex items-center gap-2">
                Explore Tools <ArrowRight size={20} />
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 px-8 py-4 rounded-xl font-bold transition-all">
                Sell Your Gear
              </button>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements (Optimized) */}
        <div className="hidden lg:block">
          <FloatingIcon icon={<Tractor size={48} />} top="10%" right="10%" color="text-yellow-400" delay={0} />
          <FloatingIcon icon={<Wheat size={44} />} bottom="20%" right="25%" color="text-green-400" delay={1} />
          <FloatingIcon icon={<Hammer size={32} />} top="25%" right="40%" color="text-gray-300" delay={2} />
        </div>
      </div>
    </section>
  );
}

// Helper component for floating icons to keep code clean
function FloatingIcon({ icon, top, right, bottom, left, color, delay }: any) {
  return (
    <motion.div
      style={{ top, right, bottom, left }}
      animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
      transition={{ repeat: Infinity, duration: 4 + delay, ease: "easeInOut", delay }}
      className={`absolute ${color} drop-shadow-lg`}
    >
      {icon}
    </motion.div>
  );
}