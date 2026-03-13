"use client";

import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";

export default function ProductCard({ product }: any) {
  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart_items") || "[]");
    const existing = cart.find((item: any) => item.productId === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ productId: product.id, quantity: 1 });
    }
    localStorage.setItem("cart_items", JSON.stringify(cart));
    // Notify other components (Navbar / CartPage)
    window.dispatchEvent(new Event("storage"));
    alert(`${product.name} added to cart!`);
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full"
    >
      <div className="relative h-56 w-full bg-gray-200">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-5 flex flex-col grow">
        <h3 className="font-bold text-gray-800 text-lg mb-1">{product.name}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-4">High quality tool designed for efficiency.</p>
        <p className="text-green-700 font-black text-xl mb-4">Rs. {product.price.toLocaleString()}</p>
        <button
          onClick={addToCart}
          className="mt-auto w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all"
        >
          <ShoppingCart size={18} /> Add to Cart
        </button>
      </div>
    </motion.div>
  );
}