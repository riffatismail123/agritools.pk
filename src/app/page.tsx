"use client";

import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { ProductType } from "@/types";
import { ShieldCheck, Truck, Headphones, ArrowRight } from "lucide-react";

export default function HomePage() {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();

        // Ensure it is an array and convert Prisma Decimal price to number
        const parsed: ProductType[] = Array.isArray(data)
          ? data.map((p: any) => ({ ...p, price: Number(p.price) }))
          : [];

        setProducts(parsed);
      } catch (err) {
        console.error("DB fetch failed:", err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <Hero />

      {/* Trust Badges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 py-8 border-y border-gray-100 bg-white/50 rounded-xl">
        <div className="flex items-center gap-4 justify-center p-4">
          <div className="bg-green-100 p-3 rounded-full">
            <ShieldCheck className="text-green-600" size={32} />
          </div>
          <div>
            <h4 className="font-bold text-gray-800">Verified Sellers</h4>
            <p className="text-sm text-gray-500">100% Secure</p>
          </div>
        </div>
        <div className="flex items-center gap-4 justify-center p-4">
          <div className="bg-green-100 p-3 rounded-full">
            <Truck className="text-green-600" size={32} />
          </div>
          <div>
            <h4 className="font-bold text-gray-800">Fast Delivery</h4>
            <p className="text-sm text-gray-500">Punjab & Sindh</p>
          </div>
        </div>
        <div className="flex items-center gap-4 justify-center p-4">
          <div className="bg-green-100 p-3 rounded-full">
            <Headphones className="text-green-600" size={32} />
          </div>
          <div>
            <h4 className="font-bold text-gray-800">Expert Support</h4>
            <p className="text-sm text-gray-500">Tool Guidance</p>
          </div>
        </div>
      </div>

      {/* Featured Grid */}
      <section className="mb-20">
        <div className="mb-8">
          <h2 className="text-3xl font-black text-gray-900">Top Categories</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-auto md:h-137.5">
          {/* Keep your hardcoded images as is */}
          <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-3xl bg-gray-100 shadow-lg">
            <img 
              src="/tract.jpg" 
              alt="Heavy duty agricultural tractor" 
              className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent flex flex-col justify-end p-8">
              <h3 className="text-4xl font-bold text-white leading-tight">Heavy Duty<br/>Tractors</h3>
              <button className="w-fit mt-4 bg-white text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-green-600 hover:text-white transition-all">View All</button>
            </div>
          </div>
          <div className="md:col-span-2 relative group overflow-hidden rounded-3xl bg-gray-100 shadow-md">
            <img src="/thrs.jpg" alt="Thresher machine" className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center"><h4 className="text-2xl font-bold text-white">Advanced Threshers</h4></div>
          </div>
          <div className="relative group overflow-hidden rounded-3xl bg-gray-100 shadow-sm">
            <img src="/plough.jpg" alt="Agricultural plough tool" className="object-cover w-full h-full" />
          </div>
          <div className="relative group overflow-hidden rounded-3xl bg-green-700 flex flex-col items-center justify-center p-6 text-center text-white">
            <h4 className="font-black text-xl">Seasonal Sale</h4>
            <p className="text-green-100 text-xs mt-2">15% Off on Harvest Tools</p>
          </div>
        </div>
      </section>

      {/* Product List */}
      <section className="pb-20">
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-4xl font-black text-gray-900">Popular Tools</h2>
          <button className="text-green-700 font-bold flex items-center gap-2">View All <ArrowRight size={18} /></button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {loading ? (
            // Loading skeletons
            [1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="animate-pulse bg-gray-50 h-80 rounded-2xl border border-gray-100"
              />
            ))
          ) : products.length > 0 ? (
            // Products list
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No products found.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}