import React from "react";
import { Star, ShoppingCart, Info } from "lucide-react";

function GadgetCard({
  name,
  image,
  price,
  oldPrice,


}) {
  return (
    <div className="relative bg-white/90 backdrop-blur-lg rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-5 flex flex-col items-center text-center border border-gray-100">
 

      <div className="w-48 h-48 flex items-center justify-center mb-4">
        <img
          src={image}
          alt={name}
          className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-110"
        />
      </div>

      <h2 className="text-lg font-semibold mb-2">{name}</h2>

      <div className="mb-4">
        <p className="text-blue-600 font-bold text-xl">₹{price}</p>
        {oldPrice && (
          <p className="text-gray-400 line-through text-sm">₹{oldPrice}</p>
        )}
      </div>

      <div className="flex gap-3">
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          <ShoppingCart className="w-4 h-4" />
          Compare
        </button>
        <button className="flex items-center gap-2 border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition">
          <Info className="w-4 h-4" />
          Details
        </button>
      </div>
    </div>
  );
}

export default GadgetCard;
