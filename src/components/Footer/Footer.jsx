import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronRight } from "react-icons/fa6";
import { IoCheckmarkCircle, IoClose } from "react-icons/io5";
import ScrollReveal from '../ScrollReveal/ScrollReveal';

const Footer = () => {
  const [email, setEmail]       = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowToast(true);
    setEmail('');
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <>
      {/* ── Toast ── */}
      <div
        className={`fixed bottom-6 right-6 z-[9999] flex items-center gap-3 bg-white border border-green-200 shadow-xl rounded-2xl px-5 py-4 min-w-[280px] transition-all duration-500 ${
          showToast
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <IoCheckmarkCircle className="text-green-500 text-2xl shrink-0" />
        <div className="flex-1">
          <p className="text-sm font-bold text-zinc-800">You're subscribed! 🎉</p>
          <p className="text-xs text-zinc-500 mt-0.5">Thanks for joining the Grocify newsletter.</p>
        </div>
        <button
          onClick={() => setShowToast(false)}
          className="text-zinc-400 hover:text-zinc-700 transition-colors ml-1"
          aria-label="Dismiss"
        >
          <IoClose className="text-lg" />
        </button>
        {/* progress bar */}
        <span
          className={`absolute bottom-0 left-0 h-[3px] bg-green-400 rounded-b-2xl transition-all duration-[3000ms] ease-linear ${
            showToast ? 'w-0' : 'w-full'
          }`}
        />
      </div>

      <footer className="relative left-1/2 -translate-x-1/2 w-screen bg-zinc-100 py-20 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-8 sm:px-8 lg:px-10 py-16">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 items-start">

            {/* Column 1: Brand */}
            <ScrollReveal animation="reveal-up" delay={0}>
              <div className="flex flex-col gap-4">
                <Link to="/" className="text-3xl font-black text-zinc-900 tracking-wide select-none w-fit hover:scale-105 transition-transform duration-200 inline-block">
                  Gr<span className="text-green-500">O</span>cify
                </Link>
                <p className="text-zinc-500 text-sm leading-relaxed max-w-[280px]">
                  Bred for a high content of beneficial substances. Our products are all fresh and healthy.
                </p>
                <p className="text-zinc-400 text-xs font-medium mt-4">2026 © All Right Reserved</p>
              </div>
            </ScrollReveal>

            {/* Column 2: Company */}
            <ScrollReveal animation="reveal-up" delay={150}>
              <div className="flex flex-col gap-4">
                <h4 className="text-lg font-bold text-zinc-800 tracking-wide">Company</h4>
                <ul className="flex flex-col gap-3 text-sm font-semibold text-zinc-700">
                  {[
                    { label: "About Us",    to: "/about"   },
                    { label: "Our Process", to: "/process" },
                    { label: "Contact Us",  to: "/contact" },
                    { label: "FAQ's",       to: "#"        },
                  ].map((item) => (
                    <li key={item.label}>
                      <Link to={item.to} className="hover:text-green-500 hover:translate-x-1 transition-all duration-200 inline-block">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Column 3: Support */}
            <ScrollReveal animation="reveal-up" delay={300}>
              <div className="flex flex-col gap-4">
                <h4 className="text-lg font-bold text-zinc-800 tracking-wide">Support</h4>
                <ul className="flex flex-col gap-3 text-sm font-semibold text-zinc-700">
                  {[
                    { label: "Support Center", to: "#"         },
                    { label: "Feedback",       to: "#"         },
                    { label: "Your Cart",      to: "/cart"     },
                    { label: "Wishlist",       to: "/wishlist" },
                  ].map((item) => (
                    <li key={item.label}>
                      <Link to={item.to} className="hover:text-green-500 hover:translate-x-1 transition-all duration-200 inline-block">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Column 4: Newsletter */}
            <ScrollReveal animation="reveal-up" delay={450}>
              <div className="flex flex-col gap-4 w-full max-w-[320px]">
                <h4 className="text-lg font-bold text-zinc-800 tracking-wide">Stay Connected</h4>
                <div className="text-sm text-zinc-500 leading-relaxed font-medium">
                  <p>Questions or Feedback?</p>
                  <p>We'd love to hear from you.</p>
                </div>
                <form
                  onSubmit={handleSubmit}
                  className="flex items-center bg-zinc-50 rounded-full p-1.5 border border-zinc-200 mt-2 focus-within:border-green-400 focus-within:bg-white focus-within:shadow-sm transition-all duration-300"
                >
                  <input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent px-3 py-1.5 text-sm text-zinc-800 outline-none placeholder:text-zinc-400 font-medium"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-green-500 hover:bg-green-600 active:scale-95 hover:scale-110 text-white p-2.5 rounded-full transition-all duration-200 flex items-center justify-center shrink-0 cursor-pointer shadow-sm"
                  >
                    <FaChevronRight className="text-xs" />
                  </button>
                </form>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;