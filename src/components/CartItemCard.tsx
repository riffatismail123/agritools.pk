"use client";

import { Trash2, Plus, Minus } from "lucide-react";
import { ProductType, CartItemType } from "@/types";

export default function CartItemCard({
  item,
  product,
  onUpdate,
}: {
  item: CartItemType;
  product: ProductType;
  onUpdate: () => void;
}) {
  const updateQuantity = (change: number) => {
    const cart: CartItemType[] = JSON.parse(localStorage.getItem("cart_items") || "[]");
    const found = cart.find((i) => i.productId === product.id);

    if (found) {
      const newQty = found.quantity + change;

      if (newQty > 0) {
        // Update quantity
        found.quantity = newQty;
      } else {
        // Remove if quantity drops to 0
        const index = cart.findIndex((i) => i.productId === product.id);
        if (index !== -1) cart.splice(index, 1);
      }

      localStorage.setItem("cart_items", JSON.stringify(cart));
      onUpdate();
      window.dispatchEvent(new Event("storage")); // Sync Navbar
    }
  };

  const handleRemove = () => {
    const cart: CartItemType[] = JSON.parse(localStorage.getItem("cart_items") || "[]");
    const updated = cart.filter((i) => i.productId !== product.id);
    localStorage.setItem("cart_items", JSON.stringify(updated));
    onUpdate();
    window.dispatchEvent(new Event("storage")); // Sync Navbar
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md">
      <img
        src={product.image}
        alt={product.name}
        className="w-full sm:w-24 h-32 sm:h-24 object-cover rounded-xl bg-gray-50"
      />

      <div className="flex-1 text-center sm:text-left">
        <h3 className="font-bold text-gray-800 text-lg leading-tight">{product.name}</h3>
        <p className="text-green-600 font-bold mt-1">
          PKR {product.price.toLocaleString()}
        </p>
      </div>

      <div className="flex items-center bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
        <button
          onClick={() => updateQuantity(-1)}
          className="p-2 hover:bg-gray-200 transition-colors"
          aria-label="Decrease quantity"
          title="Decrease quantity"
        >
          <Minus size={16} />
        </button>

        <span className="px-4 font-bold text-sm min-w-10 text-center">
          {item.quantity}
        </span>

        <button
          onClick={() => updateQuantity(1)}
          className="p-2 hover:bg-gray-200 transition-colors"
          aria-label="Increase quantity"
          title="Increase quantity"
        >
          <Plus size={16} />
        </button>
      </div>

      <button
        onClick={handleRemove}
        className="text-red-400 hover:text-red-600 p-2 transition-colors rounded-full hover:bg-red-50"
        aria-label={`Remove ${product.name} from cart`}
        title="Remove item"
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
}