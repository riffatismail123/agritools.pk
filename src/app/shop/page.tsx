"use client";

import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { ProductType } from "@/types";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function ShopPage() {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data: ProductType[]) => setProducts(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <main className="max-w-7xl mx-auto px-4 py-8 grow">
        <h1 className="text-4xl font-black text-gray-900 mb-8">Shop Our Tools</h1>

        {/* Featured */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Link href="/shop">
            <img src="/tract.jpg" alt="Tractor" className="rounded-3xl w-full h-64 object-cover shadow-md" />
          </Link>
          <Link href="/shop">
            <img src="/plough.jpg" alt="Plough" className="rounded-3xl w-full h-64 object-cover shadow-md" />
          </Link>
          <Link href="/shop">
            <img src="/thrs.jpg" alt="Thresher" className="rounded-3xl w-full h-64 object-cover shadow-md" />
          </Link>
        </div>

        {/* Product List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {loading ? (
            [1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse bg-gray-50 h-80 rounded-2xl border border-gray-100" />
            ))
          ) : products.length > 0 ? (
            products.map((product) => <ProductCard key={product.id} product={product} />)
          ) : (
            <p className="col-span-full text-center text-gray-500">No products found.</p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}