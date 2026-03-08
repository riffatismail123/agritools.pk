"use client";
import { useState } from "react";

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    stock: "",
  });

  function login() {
    if (
      email === process.env.NEXT_PUBLIC_ADMIN_EMAIL &&
      password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD
    ) {
      setIsLoggedIn(true);
    } else {
      alert("Wrong credentials ❌");
    }
  }

  async function handleAddProduct(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Product Added Successfully! ✅ Check the homepage.");
        setFormData({ name: "", description: "", price: "", image: "", stock: "" });
      } else {
        const err = await res.json();
        alert(`Error: ${err.error}`);
      }
    } catch (error) {
      alert("Network error, check your console.");
    } finally {
      setLoading(false);
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <div className="bg-white shadow-xl rounded-xl p-8 w-96 border border-green-100">
          <h2 className="text-2xl font-bold text-center mb-6 text-green-700">Admin Login</h2>
          <input
            placeholder="Email"
            className="border p-3 w-full mb-4 rounded-lg focus:outline-green-500"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="border p-3 w-full mb-6 rounded-lg focus:outline-green-500"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={login} className="bg-green-700 hover:bg-green-800 text-white w-full py-3 rounded-lg font-bold transition-all">
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 border border-gray-100">
        <h2 className="text-3xl font-black text-gray-800 mb-2 text-center">Add New Product</h2>
        <p className="text-gray-500 text-center mb-8 text-sm">Fill in the details to update Agritools.pk</p>

        <form onSubmit={handleAddProduct} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Product Name</label>
            <input
              required
              placeholder="e.g. Laser Land Leveler"
              className="w-full p-3 border rounded-xl bg-gray-50 focus:bg-white transition-all"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Description</label>
            <textarea
              placeholder="Tell farmers about this tool..."
              className="w-full p-3 border rounded-xl bg-gray-50 h-24"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase ml-1">Price (PKR)</label>
              <input
                type="number"
                required
                placeholder="45000"
                className="w-full p-3 border rounded-xl bg-gray-50"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase ml-1">Stock</label>
              <input
                type="number"
                required
                placeholder="10"
                className="w-full p-3 border rounded-xl bg-gray-50"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Image URL (Unsplash or Local)</label>
            <input
              required
              placeholder="https://images.unsplash.com/..."
              className="w-full p-3 border rounded-xl bg-gray-50"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 hover:bg-green-800 text-white font-black py-4 rounded-xl mt-4 transition-all disabled:bg-gray-400"
          >
            {loading ? "Uploading to Neon..." : "Publish Product"}
          </button>
        </form>
      </div>
    </div>
  );
}