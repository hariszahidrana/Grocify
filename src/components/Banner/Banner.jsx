import React from 'react';

const Banner = ({ title, bgImage }) => {
  return (
    <div
      className="relative h-[50vh] mt-20 flex justify-center items-center bg-center bg-cover overflow-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Animated overlay */}
      <div className="absolute inset-0 bg-black/20 animate-fade-in" />

      {/* Title — drops down from above */}
      <h2
        className="relative text-4xl sm:text-5xl text-zinc-800 bg-white/90 backdrop-blur-sm p-5 rounded-xl font-bold shadow-lg animate-fade-in-up"
        style={{ animationDelay: "0.2s" }}
      >
        {title}
      </h2>
    </div>
  );
};

export default Banner;
