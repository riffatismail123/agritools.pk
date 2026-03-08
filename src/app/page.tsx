import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { prisma } from "@/lib/prisma";
import { ProductType } from "@/types";
import { ShieldCheck, Truck, Headphones, ArrowRight } from "lucide-react";

export default async function HomePage() {
  // 1. Initialize with the correct explicit type to stop the 'any[]' error
  let products: ProductType[] = [];
  
  try {
    // 2. Fetch products and cast them to our ProductType
    const data = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
    products = data as ProductType[];
  } catch (error) {
    console.error("Database connection failed:", error);
    // Page remains safe, products is just an empty array []
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <Hero />

      {/* Trust Badges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 py-8 border-y border-gray-100 bg-white/50 rounded-xl">
        <div className="flex items-center gap-4 justify-center p-4">
          <div className="bg-green-100 p-3 rounded-full"><ShieldCheck className="text-green-600" size={32} /></div>
          <div><h4 className="font-bold text-gray-800">Verified Sellers</h4><p className="text-sm text-gray-500">100% Secure</p></div>
        </div>
        <div className="flex items-center gap-4 justify-center p-4">
          <div className="bg-green-100 p-3 rounded-full"><Truck className="text-green-600" size={32} /></div>
          <div><h4 className="font-bold text-gray-800">Fast Delivery</h4><p className="text-sm text-gray-500">Punjab & Sindh</p></div>
        </div>
        <div className="flex items-center gap-4 justify-center p-4">
          <div className="bg-green-100 p-3 rounded-full"><Headphones className="text-green-600" size={32} /></div>
          <div><h4 className="font-bold text-gray-800">Expert Support</h4><p className="text-sm text-gray-500">Tool Guidance</p></div>
        </div>
      </div>

      {/* Featured Grid */}
      <section className="mb-20">
        <div className="mb-8">
          <h2 className="text-3xl font-black text-gray-900">Top Categories</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-auto md:h-137.5">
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
            <h4 className="font-black text-xl">Seasonal Sale</h4><p className="text-green-100 text-xs mt-2">15% Off on Harvest Tools</p>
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
          {products.length > 0 ? (
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            // Placeholder skeletons if no products are found or DB is connecting
            [1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse bg-gray-50 h-80 rounded-2xl border border-gray-100" />
            ))
          )}
        </div>
      </section>
    </main>
  );
}