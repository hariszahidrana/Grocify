import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaShoppingBag, FaTrash, FaPlus, FaMinus, FaArrowRight, FaTag } from "react-icons/fa";
import { MdLocalShipping } from "react-icons/md";
import {
  selectCartItems, selectCartTotal,
  removeFromCart, incrementQty, decrementQty, clearCart,
} from "../store/slices/cartSlice";
import ScrollReveal from "../components/ScrollReveal/ScrollReveal";

const PROMO_CODES = { GROCIFY10: 10, FRESH20: 20, NEWUSER15: 15 };
const DELIVERY_FEE = 150;
const TAX_RATE = 0.05;
const FREE_DELIVERY_THRESHOLD = 2000;

const CartPage = () => {
  const dispatch   = useDispatch();
  const cartItems  = useSelector(selectCartItems);
  const subtotal   = useSelector(selectCartTotal);

  const [promoCode,    setPromoCode]    = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError,   setPromoError]   = useState("");

  const handleApplyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (PROMO_CODES[code] !== undefined) {
      setAppliedPromo({ code, discount: PROMO_CODES[code] });
      setPromoError("");
    } else {
      setAppliedPromo(null);
      setPromoError("Invalid code. Try GROCIFY10, FRESH20, or NEWUSER15.");
    }
  };

  const deliveryFee    = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const discountAmount = appliedPromo ? Math.floor((subtotal * appliedPromo.discount) / 100) : 0;
  const taxAmount      = Math.floor((subtotal - discountAmount) * TAX_RATE);
  const grandTotal     = subtotal - discountAmount + taxAmount + deliveryFee;

  // ─── Empty State ───
  if (cartItems.length === 0) {
    return (
      <main className="overflow-x-hidden">
        <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center px-6 py-24 text-center">
          <ScrollReveal animation="reveal-scale">
            <div className="w-36 h-36 bg-green-50 rounded-full flex items-center justify-center mb-8 shadow-inner animate-pulse-ring mx-auto">
              <FaShoppingBag className="text-green-300 text-7xl animate-float" />
            </div>
          </ScrollReveal>
          <ScrollReveal animation="reveal-up" delay={150}>
            <h1 className="text-3xl sm:text-4xl font-black text-zinc-800 mb-3">Your Cart is Empty</h1>
          </ScrollReveal>
          <ScrollReveal animation="reveal-up" delay={250}>
            <p className="text-zinc-500 text-base max-w-sm mb-8 leading-relaxed">
              Looks like you haven't added anything yet. Explore our fresh products and start filling your cart!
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

  // ─── Populated Cart ───
  return (
    <main className="overflow-x-hidden">
      {/* Page Header */}
      <div className="bg-white pt-28 pb-6 px-6 sm:px-10 lg:px-16 border-b border-zinc-100">
        <div className="max-w-[1400px] mx-auto">
          <ScrollReveal animation="reveal-up">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-black text-zinc-900">
                  Shopping <span className="text-green-500">Cart</span>
                </h1>
                <p className="text-zinc-500 text-sm mt-1">
                  {cartItems.reduce((a, i) => a + i.quantity, 0)} items in your cart
                </p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => dispatch(clearCart())}
                  className="text-sm font-semibold text-zinc-400 hover:text-red-500 transition-colors cursor-pointer hover:scale-105"
                >
                  Clear All
                </button>
                <Link to="/" className="flex items-center gap-2 text-sm font-semibold text-green-600 hover:text-green-700 hover:translate-x-1 transition-all duration-200">
                  Continue Shopping <FaArrowRight />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Split Layout */}
      <section className="bg-zinc-50 py-10 px-6 sm:px-10 lg:px-16 min-h-[70vh]">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-8 items-start">

          {/* Left: Item List */}
          <div className="flex-1 flex flex-col gap-4">
            {cartItems.map((item, index) => (
              <ScrollReveal key={item.id} animation="reveal-left" delay={index * 80} className="w-full">
                <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 p-4 sm:p-5 flex items-center gap-4 sm:gap-6 group">
                  {/* Image */}
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-zinc-50 rounded-xl flex items-center justify-center shrink-0 overflow-hidden group-hover:bg-green-50 transition-colors duration-300">
                    <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h3 className="text-base font-bold text-zinc-800 mt-1 truncate group-hover:text-green-700 transition-colors duration-200">
                      {item.name}
                    </h3>
                    <p className="text-lg font-black text-zinc-900">
                      PKR.<span className="text-green-600">{item.price}</span>
                      <span className="text-xs font-normal text-zinc-400 ml-1">/ unit</span>
                    </p>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3 shrink-0">
                    {/* Qty Stepper */}
                    <div className="flex items-center gap-2 border border-zinc-200 rounded-full p-1">
                      <button
                        onClick={() => dispatch(decrementQty(item.id))}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-zinc-100 hover:bg-green-100 hover:text-green-600 text-zinc-600 transition-all duration-200 cursor-pointer hover:scale-110 active:scale-90"
                      >
                        <FaMinus className="text-xs" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold text-zinc-800 select-none">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => dispatch(incrementQty(item.id))}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-zinc-100 hover:bg-green-100 hover:text-green-600 text-zinc-600 transition-all duration-200 cursor-pointer hover:scale-110 active:scale-90"
                      >
                        <FaPlus className="text-xs" />
                      </button>
                    </div>

                    <p className="text-sm font-black text-green-600 min-w-[80px] text-right hidden sm:block">
                      PKR.{item.price * item.quantity}
                    </p>

                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-red-500 bg-zinc-50 hover:bg-red-50 rounded-full transition-all duration-200 cursor-pointer hover:scale-125 active:scale-90"
                    >
                      <FaTrash className="text-sm" />
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Right: Order Summary */}
          <ScrollReveal animation="reveal-right" delay={100} className="w-full lg:w-[380px] lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl border border-zinc-100 shadow-sm p-7 flex flex-col gap-5">
              <h2 className="text-xl font-black text-zinc-800">Order Summary</h2>

              {/* Line Items */}
              <div className="flex flex-col gap-3 text-sm">
                <div className="flex justify-between text-zinc-600">
                  <span>Subtotal ({cartItems.reduce((a, i) => a + i.quantity, 0)} items)</span>
                  <span className="font-semibold text-zinc-800">PKR.{subtotal}</span>
                </div>
                {appliedPromo && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({appliedPromo.discount}% — {appliedPromo.code})</span>
                    <span className="font-semibold">−PKR.{discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-600">
                  <span className="flex items-center gap-1.5"><MdLocalShipping />Delivery Fee</span>
                  {deliveryFee === 0
                    ? <span className="font-semibold text-green-600">FREE</span>
                    : <span className="font-semibold text-zinc-800">PKR.{deliveryFee}</span>
                  }
                </div>
                {deliveryFee > 0 && (
                  <p className="text-xs text-zinc-400">Add PKR.{FREE_DELIVERY_THRESHOLD - subtotal} more for free delivery</p>
                )}
                <div className="flex justify-between text-zinc-600">
                  <span>Tax (5%)</span>
                  <span className="font-semibold text-zinc-800">PKR.{taxAmount}</span>
                </div>
              </div>

              <div className="border-t border-zinc-100 pt-4 flex justify-between">
                <span className="text-base font-black text-zinc-800">Grand Total</span>
                <span className="text-base font-black text-green-600">PKR.{grandTotal}</span>
              </div>

              {/* Promo Code */}
              <div>
                <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Promo Code</p>
                <div className="flex gap-2">
                  <div className="flex-1 flex items-center gap-2 border border-zinc-200 rounded-full px-3 py-2 focus-within:border-green-400 transition-all bg-zinc-50">
                    <FaTag className="text-zinc-400 text-xs shrink-0" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => { setPromoCode(e.target.value.toUpperCase()); setPromoError(""); }}
                      onKeyDown={(e) => e.key === "Enter" && handleApplyPromo()}
                      placeholder="Enter code"
                      className="flex-1 bg-transparent text-sm text-zinc-800 outline-none placeholder:text-zinc-400"
                    />
                  </div>
                  <button
                    onClick={handleApplyPromo}
                    className="bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all duration-200 cursor-pointer shrink-0 hover:scale-105 active:scale-95"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-red-500 text-xs mt-1.5">{promoError}</p>}
                {appliedPromo && (
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-green-600 text-xs font-semibold animate-fade-in">
                      ✓ {appliedPromo.code} applied — {appliedPromo.discount}% off!
                    </p>
                    <button onClick={() => { setAppliedPromo(null); setPromoCode(""); }} className="text-zinc-400 text-xs hover:text-red-500 transition-colors cursor-pointer">
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* CTA */}
              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-bold py-4 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-base cursor-pointer"
              >
                Proceed to Checkout <FaArrowRight />
              </button>

              <p className="text-center text-xs text-zinc-400">
                Secure checkout · Free returns · 24h delivery guarantee
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
};

export default CartPage;
