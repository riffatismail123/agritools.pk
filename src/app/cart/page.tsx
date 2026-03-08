"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartItemCard from "@/components/CartItemCard";
import { ProductType, CartItemType } from "@/types";
import { ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItemType[]>([]);
  const [products, setProducts] = useState<ProductType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadCartData = () => {
    const data = localStorage.getItem("cart_items");
    setCartItems(data ? JSON.parse(data) : []);
  };

  useEffect(() => {
    loadCartData();
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Failed to fetch products");
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const subtotal = cartItems.reduce((acc, item) => {
    const product = products.find((p) => p.id === item.productId);
    return acc + (product ? Number(product.price) * item.quantity : 0);
  }, 0);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="grow max-w-6xl mx-auto w-full p-4 md:p-10">
        <header className="mb-10 text-center md:text-left">
          <h1 className="text-4xl font-black text-gray-900 flex items-center justify-center md:justify-start gap-3">
            Your Cart <ShoppingBag className="text-green-600" />
          </h1>
          <p className="text-gray-500 mt-2">Premium AgriTools for your farm.</p>
        </header>

        {isLoading ? (
          <div className="flex justify-center py-20 italic text-gray-400">Loading your tools...</div>
        ) : cartItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
            <p className="text-xl text-gray-500 mb-6">Your cart is feeling a bit light!</p>
            <Link href="/" className="bg-green-600 text-white px-8 py-3 rounded-full font-bold">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* List */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <CartItemCard 
                    key={item.productId} 
                    item={item} 
                    product={product} 
                    onUpdate={loadCartData} 
                  />
                );
              })}
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
                <h2 className="text-xl font-bold mb-6 text-gray-800">Order Summary</h2>
                <div className="flex justify-between mb-4">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-bold">Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between mb-6 pb-6 border-b">
                  <span className="text-gray-500">Delivery</span>
                  <span className="text-green-600 font-bold">Free</span>
                </div>
                <div className="flex justify-between mb-8">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-2xl font-black text-green-700">Rs. {subtotal.toLocaleString()}</span>
                </div>
                <button className="w-full bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all">
                  Checkout Now <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}