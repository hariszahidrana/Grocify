import React from 'react';
import { FaHeart, FaPlus } from "react-icons/fa6";
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '../../store/slices/wishlistSlice';
import Button from '../Button/Button';

const ProductCard = ({ product }) => {
  const { id, image, name, price, category } = product;
  const dispatch    = useDispatch();
  const isWishlisted = useSelector(selectIsWishlisted(id));

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart(product));
  };

  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    dispatch(toggleWishlist(product));
  };

  return (
    <div className="bg-white border border-zinc-100 rounded-2xl p-5 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative flex flex-col justify-between group h-full">

      {/* Top Row: Category + Actions */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-bold text-green-500 bg-green-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
          {category}
        </span>
        <div className="flex gap-2">
          <button
            onClick={handleToggleWishlist}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`p-2 rounded-full transition-all duration-200 cursor-pointer hover:scale-125 active:scale-90 ${
              isWishlisted
                ? "text-red-500 bg-red-50 hover:bg-red-100 scale-110"
                : "text-zinc-400 hover:text-red-500 bg-zinc-50 hover:bg-red-50"
            }`}
          >
            <FaHeart className="text-sm" />
          </button>
          <button
            onClick={handleAddToCart}
            aria-label="Add to cart"
            className="p-2 text-zinc-400 hover:text-green-500 bg-zinc-50 hover:bg-green-50 rounded-full transition-all duration-200 cursor-pointer hover:scale-125 active:scale-90"
          >
            <FaPlus className="text-sm" />
          </button>
        </div>
      </div>

      {/* Product Image */}
      <div className="h-44 w-full flex items-center justify-center overflow-hidden mb-4 p-2 rounded-xl bg-zinc-50 group-hover:bg-green-50 transition-colors duration-300">
        <img
          src={image}
          alt={name}
          className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Product Info */}
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-bold text-zinc-800 line-clamp-1 group-hover:text-green-700 transition-colors duration-200">
          {name}
        </h3>
        <p className="text-xl font-black text-zinc-900 mt-0.5">
          PKR.<span className="text-green-600">{price}</span>
        </p>

        <div className="mt-4" onClick={handleAddToCart}>
          <Button content="Add to Cart" />
        </div>
      </div>

    </div>
  );
};

export default ProductCard;