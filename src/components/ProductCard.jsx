import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="group cursor-pointer">
      {/* Image Wrapper */}
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        
        {/* Badges */}
        {product.soldOut ? (
          <div className="absolute top-3 left-3 bg-black text-white text-xs font-bold px-2 py-1 uppercase">
            Sold Out
          </div>
        ) : (
          <div className="absolute top-3 left-3 bg-white text-black text-xs font-bold px-2 py-1 uppercase opacity-0 group-hover:opacity-100 transition-opacity">
            New
          </div>
        )}

        {/* Quick Add Button */}
        {!product.soldOut && (
          <button className="absolute bottom-0 left-0 w-full bg-white text-black py-4 font-bold uppercase tracking-wider text-sm translate-y-full group-hover:translate-y-0 transition-transform duration-300 hover:bg-black hover:text-white border-t border-black">
            Add to Cart
          </button>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-1 text-center sm:text-left">
        <h3 className="text-sm font-bold uppercase tracking-wide text-gray-900 group-hover:underline decoration-1 underline-offset-4">
          {product.name}
        </h3>
        <div className="flex justify-center sm:justify-between items-center text-sm text-gray-500">
          <span>{product.color}</span>
          <span className="font-medium text-black">${product.price}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;