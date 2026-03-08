"use client";
import { motion } from "framer-motion";
import { Atom, ShoppingCart, Menu, User } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Stylish Name & Moving Icon */}
          <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="text-green-600 shadow-[0_0_15px_rgba(22,163,74,0.2)] rounded-full"
            >
              <Atom size={32} strokeWidth={2.5} />
            </motion.div>
            
            <div className="flex flex-col group-hover:translate-x-1 transition-transform duration-300">
              <span className="text-xl font-black tracking-tighter text-gray-900 leading-none">
                RIFFAT <span className="text-green-600">ISMAIL</span>
              </span>
              <span className="text-[13px] font-bold uppercase tracking-[0.2em] text-gray-400">
                Agritools Dev
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-bold text-gray-600 hover:text-green-600 transition-colors uppercase tracking-widest">Home</Link>
            <Link href="/shop" className="text-sm font-bold text-gray-600 hover:text-green-600 transition-colors uppercase tracking-widest">Shop</Link>
            <Link href="/admin" className="text-sm font-bold text-gray-600 hover:text-green-600 transition-colors uppercase tracking-widest">Admin</Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Added aria-label to fix the error */}
            <button 
              aria-label="View Shopping Cart"
              className="p-2 hover:bg-gray-100 rounded-full transition-colors relative group"
            >
              <ShoppingCart size={22} className="text-gray-700 group-hover:text-green-600 transition-colors" />
              <span className="absolute top-1 right-1 bg-green-600 text-white text-[10px] font-bold px-1.5 rounded-full border-2 border-white">
                0
              </span>
            </button>

            <Link 
              href="/admin" 
              aria-label="Admin Dashboard"
              className="p-2 hover:bg-gray-100 rounded-full transition-colors group"
            >
              <User size={22} className="text-gray-700 group-hover:text-green-600 transition-colors" />
            </Link>

            <button 
              aria-label="Open Mobile Menu"
              className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              <Menu size={24} />
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}