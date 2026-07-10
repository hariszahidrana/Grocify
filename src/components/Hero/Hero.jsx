import React from "react";
import { Link } from "react-router-dom";
import Grocery from "../../assets/grocery.png";
import Button from "../Button/Button";

const Hero = () => {
  return (
    <section className="overflow-hidden">
      <div className="min-h-screen max-w-[1400px] mx-auto px-6 py-10 flex flex-col-reverse items-center gap-12 sm:flex-row sm:items-center sm:px-10 sm:py-16 mt-5">

        {/* Hero Content */}
        <div className="content flex-1 text-center sm:text-left">

          {/* Badge — pops in with spring */}
          <span
            className="inline-block bg-green-100 text-green-500 px-5 py-2 rounded-full text-sm animate-hero-badge"
            style={{ animationDelay: "0ms" }}
          >
            Export Best Quality
          </span>

          {/* Headline — staggered lines */}
          <h1
            className="text-4xl font-bold mt-6 sm:text-6xl lg:text-7xl animate-fade-in-up"
            style={{ animationDelay: "150ms" }}
          >
            Tasty Organic{" "}
            <span className="text-green-500">Fruits</span> &{" "}
            <span className="text-green-500">Veggies</span>
            <span className="block mt-2">In Your City</span>
          </h1>

          {/* Sub-text */}
          <p
            className="text-zinc-600 text-base sm:text-lg max-w-xl mx-auto mt-7 mb-8 sm:mx-0 animate-fade-in-up"
            style={{ animationDelay: "300ms" }}
          >
            Bred for a high content of beneficial substances. Our products are
            all fresh and healthy.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-wrap gap-4 justify-center sm:justify-start animate-fade-in-up"
            style={{ animationDelay: "450ms" }}
          >
            <Button content="Shop Now" />
            <Link
              to="/about"
              className="border-2 border-zinc-200 text-zinc-700 font-semibold px-8 py-3 rounded-full hover:border-green-400 hover:text-green-600 hover:-translate-y-0.5 transition-all duration-200"
            >
              Learn More
            </Link>
          </div>

          {/* Trust badges */}
          <div
            className="flex flex-wrap gap-6 justify-center sm:justify-start mt-10 animate-fade-in-up"
            style={{ animationDelay: "600ms" }}
          >
            {["100% Organic", "Free Delivery", "Fresh Daily"].map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-sm text-zinc-500 font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse-ring" />
                {badge}
              </div>
            ))}
          </div>
        </div>

        {/* Hero Image — floats */}
        <div
          className="img flex-1 flex justify-center sm:justify-end animate-fade-in"
          style={{ animationDelay: "200ms" }}
        >
          <img
            className="w-full max-w-[520px] object-contain animate-float"
            style={{ animationDelay: "0.4s" }}
            src={Grocery}
            alt="Hero grocery image"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;
