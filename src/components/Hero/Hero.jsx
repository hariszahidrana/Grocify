import React from "react";
import Grocery from "../../assets/grocery.png";
import Button from "../Button/Button";

const Hero = () => {
  return (
    <section>
      <div className="min-h-screen max-w-[1400px] mx-auto px-6 py-10 flex flex-col-reverse items-center gap-12 sm:flex-row sm:items-center sm:px-10 sm:py-16 mt-5 ">
        {/* hero content */}
        <div className="content flex-1 text-center sm:text-left">
          <span className="inline-block bg-green-100 text-green-500 px-5 py-2 rounded-full text-sm">
            Export Best Quality
          </span>
          <h1 className="text-4xl font-bold mt-6 sm:text-6xl lg:text-7xl">
            Tasty Organic <span className="text-green-500">Fruits</span> &amp; <span className="text-green-500">Veggies</span>
            <span className="block mt-2">In Your City</span>
          </h1>
          <p className="text-zinc-600 text-base sm:text-lg max-w-xl mx-auto mt-7 mb-8 sm:mx-0">
            Bred for a high content of beneficial substances. Our products are
            all fresh and healthy.
          </p>
          <Button content="Shop Now" />
        </div>
        {/* image */}
        <div className="img flex-1 flex justify-center sm:justify-end">
          <img className="w-full max-w-[520px] object-contain" src={Grocery} alt="Hero-Image" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
