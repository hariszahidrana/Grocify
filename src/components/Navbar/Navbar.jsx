import React, { useState } from "react";
import { FaHeart } from "react-icons/fa6";
import { HiShoppingBag } from "react-icons/hi2";
import { IoSearch, IoMenu } from "react-icons/io5";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white fixed inset-x-0 top-0 z-50 border-b border-zinc-200">
      <nav className="flex h-20 items-center justify-between max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="logo">
          <a href="#" className="text-3xl font-bold">
            Gr<span className="text-green-400 uppercase">O</span>cify
          </a>
        </div>

        <div className="hidden md:flex items-center gap-10">
          <a href="#" className="font-semibold tracking-wider text-green-500">
            Home
          </a>
          <a href="#" className="font-semibold tracking-wider text-zinc-800 hover:text-green-500 transition-colors">
            About Us
          </a>
          <a href="#" className="font-semibold tracking-wider text-zinc-800 hover:text-green-500 transition-colors">
            Process
          </a>
          <a href="#" className="font-semibold tracking-wider text-zinc-800 hover:text-green-500 transition-colors">
            Contact Us
          </a>
        </div>

        <div className="flex items-center gap-3 md:gap-6">
          <div className="hidden md:flex relative items-center">
            <input
              type="text"
              placeholder="Search..."
              className="w-60 rounded-full border border-zinc-300 bg-white px-4 py-1.5 text-sm text-zinc-700 outline-none transition-all focus:border-green-500"
            />
            <button type="button" className="absolute right-3 text-zinc-500 text-lg hover:text-green-500 transition-colors">
              <IoSearch />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-zinc-800 text-2xl hover:text-green-500 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <FaHeart />
            </a>
            <a
              href="#"
              className="text-zinc-800 text-2xl hover:text-green-500 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <HiShoppingBag />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-800 transition-colors hover:border-green-400 hover:text-green-500 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            <IoMenu className="text-2xl" />
          </button>
        </div>
      </nav>

      <div
        className={`absolute right-4 top-24 z-40 w-[min(92vw,340px)] rounded-[32px] border border-white/20 bg-white/15 p-5 shadow-2xl shadow-black/15 backdrop-blur-xl backdrop-saturate-150 ${isOpen ? "grid" : "hidden"}`}
      >
        <div className="flex flex-col gap-3">
          <a
            href="#"
            onClick={() => setIsOpen(false)}
            className="block rounded-2xl px-4 py-3 text-base font-semibold text-zinc-900 hover:bg-green-50 hover:text-green-600 transition-colors"
          >
            Home
          </a>
          <a
            href="#"
            onClick={() => setIsOpen(false)}
            className="block rounded-2xl px-4 py-3 text-base font-semibold text-zinc-900 hover:bg-green-50 hover:text-green-600 transition-colors"
          >
            About Us
          </a>
          <a
            href="#"
            onClick={() => setIsOpen(false)}
            className="block rounded-2xl px-4 py-3 text-base font-semibold text-zinc-900 hover:bg-green-50 hover:text-green-600 transition-colors"
          >
            Process
          </a>
          <a
            href="#"
            onClick={() => setIsOpen(false)}
            className="block rounded-2xl px-4 py-3 text-base font-semibold text-zinc-900 hover:bg-green-50 hover:text-green-600 transition-colors"
          >
            Contact Us
          </a>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-full border border-white/30 bg-white/30 px-3 py-2 text-zinc-900">
          <input
            type="text"
            placeholder="Search..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-500"
          />
          <button type="button" className="text-zinc-700 hover:text-green-500">
            <IoSearch className="text-xl" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
