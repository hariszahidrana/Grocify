import React, { useState } from "react";
import { FaHeart } from "react-icons/fa6";
import { HiShoppingBag } from "react-icons/hi2";
import { IoSearch, IoMenu, IoClose } from "react-icons/io5";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setSearchQuery, selectSearchQuery } from "../../store/slices/searchSlice";
import { selectCartCount } from "../../store/slices/cartSlice";
import { selectWishlistCount } from "../../store/slices/wishlistSlice";

const navLinks = [
  { label: "Home",       to: "/" },
  { label: "About Us",   to: "/about" },
  { label: "Process",    to: "/process" },
  { label: "Contact Us", to: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate  = useNavigate();
  const cartCount     = useSelector(selectCartCount);
  const wishlistCount = useSelector(selectWishlistCount);
  const searchQuery   = useSelector(selectSearchQuery);

  const handleSearch = (e) => {
    dispatch(setSearchQuery(e.target.value));
  };

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      navigate("/allproducts");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearchSubmit();
  };

  return (
    <header className="bg-white fixed inset-x-0 top-0 z-50 border-b border-zinc-200 animate-navbar-drop">
      <nav className="flex h-20 items-center justify-between max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">

        {/* Logo */}
        <div className="logo animate-fade-in" style={{ animationDelay: "0.15s" }}>
          <Link to="/" className="text-3xl font-black text-zinc-900 tracking-wide select-none transition-transform duration-200 hover:scale-105 inline-block">
            Gr<span className="text-green-400 uppercase">O</span>cify
          </Link>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `font-semibold tracking-wider transition-all duration-200 relative group animate-fade-in ${
                  isActive ? "text-green-500" : "text-zinc-800 hover:text-green-500"
                }`
              }
              style={{ animationDelay: `${0.1 + i * 0.08}s` }}
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-0.5 bg-green-500 rounded-full transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3 md:gap-6">
          {/* Desktop Search */}
          <div className="hidden md:flex relative items-center animate-fade-in" style={{ animationDelay: "0.45s" }}>
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={handleSearch}
              onKeyDown={handleKeyDown}
              className="w-60 rounded-full border border-zinc-300 bg-white px-4 py-1.5 text-sm text-zinc-700 outline-none transition-all duration-300 focus:border-green-500 focus:w-72 focus:shadow-sm"
            />
            <button type="button" onClick={handleSearchSubmit} className="absolute right-3 text-zinc-500 text-lg hover:text-green-500 transition-all duration-200 hover:scale-110">
              <IoSearch />
            </button>
          </div>

          {/* Wishlist & Cart Icons */}
          <div className="flex items-center gap-4 animate-fade-in" style={{ animationDelay: "0.55s" }}>
            <Link
              to="/wishlist"
              className="relative text-zinc-800 text-2xl hover:text-red-500 transition-all duration-200 hover:-translate-y-0.5 hover:scale-110"
              aria-label="Wishlist"
            >
              <FaHeart />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-0.5 leading-none animate-scale-in">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>
            <Link
              to="/cart"
              className="relative text-zinc-800 text-2xl hover:text-green-500 transition-all duration-200 hover:-translate-y-0.5 hover:scale-110"
              aria-label="Shopping cart"
            >
              <HiShoppingBag />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] bg-green-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-0.5 leading-none">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-800 transition-all duration-200 hover:border-green-400 hover:text-green-500 hover:scale-110 active:scale-95 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            <span className={`transition-all duration-200 ${isOpen ? "rotate-90" : "rotate-0"}`}>
              {isOpen ? <IoClose className="text-2xl" /> : <IoMenu className="text-2xl" />}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <div
        className={`absolute right-4 top-24 z-40 w-[min(92vw,340px)] rounded-[32px] border border-white/20 bg-white/95 p-5 shadow-2xl shadow-black/15 backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 origin-top-right ${
          isOpen
            ? "opacity-100 pointer-events-auto scale-100 translate-y-0"
            : "opacity-0 pointer-events-none scale-95 -translate-y-2"
        }`}
      >
        <div className="flex flex-col gap-1">
          {navLinks.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setIsOpen(false)}
              style={{ transitionDelay: isOpen ? `${i * 50}ms` : "0ms" }}
              className={({ isActive }) =>
                `block rounded-2xl px-4 py-3 text-base font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-green-50 text-green-600 translate-x-1"
                    : "text-zinc-900 hover:bg-green-50 hover:text-green-600 hover:translate-x-1"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Mobile Search */}
        <div className="mt-4 flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-2 text-zinc-900 focus-within:border-green-400 focus-within:shadow-sm transition-all duration-200">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={handleSearch}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-500"
          />
          <button type="button" onClick={handleSearchSubmit} className="text-zinc-700 hover:text-green-500 transition-colors">
            <IoSearch className="text-xl" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
