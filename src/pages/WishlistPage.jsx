import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaHeart, FaTrash, FaShoppingBag, FaArrowRight } from "react-icons/fa";
import { selectWishlistItems, removeFromWishlist } from "../store/slices/wishlistSlice";
import { addToCart } from "../store/slices/cartSlice";
import ScrollReveal from "../components/ScrollReveal/ScrollReveal";

const WishlistPage = () => {
  const dispatch       = useDispatch();
  const wishlistItems  = useSelector(selectWishlistItems);

  const handleRemove    = (id)      => dispatch(removeFromWishlist(id));
  const handleAddToCart = (product) => dispatch(addToCart(product));

  // ─── Empty State ───
  if (wishlistItems.length === 0) {
    return (
      <main className="overflow-x-hidden">
        <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center px-6 py-24 text-center">
          <ScrollReveal animation="reveal-scale">
            <div className="w-36 h-36 bg-red-50 rounded-full flex items-center justify-center mb-8 shadow-inner animate-pulse-ring mx-auto">
              <FaHeart className="text-red-300 text-7xl animate-float" />
            </div>
          </ScrollReveal>
          <ScrollReveal animation="reveal-up" delay={150}>
            <h1 className="text-3xl sm:text-4xl font-black text-zinc-800 mb-3">Your Wishlist is Empty</h1>
          </ScrollReveal>
          <ScrollReveal animation="reveal-up" delay={250}>
            <p className="text-zinc-500 text-base max-w-sm mb-8 leading-relaxed">
              You haven't saved any items yet. Browse our fresh products and heart the ones you love!
            </p>
          </ScrollReveal>
          <ScrollReveal animation="reveal-up" delay={350}>
            <Link
              to="/"
              className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-semibold px-8 py-3.5 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <FaShoppingBag />Shop Now
            </Link>
          </ScrollReveal>
        </div>
      </main>
    );
  }

  // ─── Populated State ───
  return (
    <main className="overflow-x-hidden">
      {/* Page Header */}
      <div className="bg-white pt-28 pb-6 px-6 sm:px-10 lg:px-16 border-b border-zinc-100">
        <div className="max-w-[1400px] mx-auto">
          <ScrollReveal animation="reveal-up">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-black text-zinc-900">
                  My <span className="text-red-500">Wishlist</span>
                </h1>
                <p className="text-zinc-500 text-sm mt-1">
                  {wishlistItems.length} {wishlistItems.length === 1 ? "item" : "items"} saved
                </p>
              </div>
              <Link to="/" className="flex items-center gap-2 text-sm font-semibold text-green-600 hover:text-green-700 hover:translate-x-1 transition-all duration-200">
                Continue Shopping <FaArrowRight />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Grid */}
      <section className="bg-zinc-50 py-12 px-6 sm:px-10 lg:px-16 min-h-[60vh]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlistItems.map((product, index) => (
              <ScrollReveal
                key={product.id}
                animation="reveal-up"
                delay={100 + (index % 4) * 100}
                className="h-full"
              >
                <div className="bg-white rounded-2xl p-5 border border-zinc-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col group h-full">
                  {/* Category + Remove */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-green-500 bg-green-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {product.category}
                    </span>
                    <button
                      onClick={() => handleRemove(product.id)}
                      className="p-2 text-red-400 hover:text-red-600 bg-red-50 hover:bg-red-100 rounded-full transition-all duration-200 cursor-pointer hover:scale-125 active:scale-90"
                    >
                      <FaTrash className="text-xs" />
                    </button>
                  </div>

                  {/* Image */}
                  <div className="h-40 flex items-center justify-center overflow-hidden mb-4 p-2 rounded-xl bg-zinc-50 group-hover:bg-green-50 transition-colors duration-300">
                    <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500" />
                  </div>

                  {/* Info */}
                  <div className="flex flex-col gap-1 flex-1">
                    <h3 className="text-base font-bold text-zinc-800 line-clamp-1 group-hover:text-green-700 transition-colors duration-200">{product.name}</h3>
                    <p className="text-lg font-black text-zinc-900">PKR.<span className="text-green-600">{product.price}</span></p>
                  </div>

                  {/* Actions */}
                  <div className="mt-4 flex flex-col gap-2">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-semibold px-4 py-2.5 rounded-full shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 hover:scale-[1.02] active:scale-95 transition-all duration-200 text-sm cursor-pointer"
                    >
                      <FaShoppingBag className="text-xs" />Add to Cart
                    </button>
                    <button
                      onClick={() => handleRemove(product.id)}
                      className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-zinc-500 hover:text-red-500 py-2 rounded-full hover:bg-red-50 transition-all duration-200 cursor-pointer hover:scale-[1.01]"
                    >
                      <FaHeart className="text-xs" />Remove from Liked
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default WishlistPage;
