import React, { useState, useEffect, useRef } from 'react';
import Heading from '../Heading/Heading';
import { FaStar } from "react-icons/fa6";
import ScrollReveal from '../ScrollReveal/ScrollReveal';

const testimonialsData = [
  { id: 1, name: "M-Haris",        role: "Food Blogger",   rating: 5, image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80", text: "FreshBasket is my go-to store for all grocery needs. Their produce is always fresh, and the delivery is super fast. I love the user-friendly interface and variety of organic options!" },
  { id: 2, name: "Abdullah",       role: "Chef",           rating: 5, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80", text: "As a chef, quality ingredients are everything. FreshBasket consistently delivers the best vegetables, herbs, and pantry staples. Highly recommended!" },
  { id: 3, name: "Alya Zahra",     role: "Model",          rating: 5, image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80", text: "Shopping online with FreshBasket has saved me so much time. I trust them for my family's weekly groceries—always fresh, affordable, and reliable." },
  { id: 4, name: "Zainab Khan",    role: "Home Baker",     rating: 5, image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80", text: "The dairy products and eggs are absolutely premium quality. My baking results have improved so much since I switched to sourcing my ingredients from here." },
  { id: 5, name: "Muhammad Ramzan", role: "Fitness Coach", rating: 5, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80", text: "Finding 100% clean organic meat and raw honey is tough, but this platform delivers exactly what it promises. Essential for anyone keeping an eye on their macro diet targets." },
  { id: 6, name: "Fatima Noor",    role: "Working Mother", rating: 5, image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80", text: "Managing a job and home is easier now. The vegetables arrive pre-sorted, clean, and perfectly crisp every single time. It completely eliminates the weekend market hassle!" },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (!isPaused) {
      timeoutRef.current = setTimeout(() => {
        setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
      }, 3500);
    }
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [currentIndex, isPaused]);

  return (
    <section className="py-20 overflow-hidden">
      <div className='max-w-[1400px] px-10 mx-auto'>

        {/* Heading */}
        <ScrollReveal animation="reveal-up">
          <div className="mb-12">
            <Heading highlight="Customers" heading="Saying" />
          </div>
        </ScrollReveal>

        {/* Carousel */}
        <ScrollReveal animation="reveal-up" delay={200}>
          <div
            className="relative w-full overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Slider Track */}
            <div
              className="flex transition-transform duration-700 ease-in-out gap-6"
              style={{ transform: `translateX(-${currentIndex * (100 / testimonialsData.length)}%)` }}
            >
              {testimonialsData.map((item) => (
                <div
                  key={item.id}
                  className="min-w-[100%] sm:min-w-[calc(50%-12px)] lg:min-w-[calc(33.333%-16px)] bg-[#f9f9f9] border border-zinc-100 rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 hover:bg-white hover:shadow-xl hover:-translate-y-3 cursor-pointer select-none group"
                >
                  <div>
                    {/* Profile + Rating */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 rounded-full p-0.5 border-2 border-orange-400 overflow-hidden shrink-0 group-hover:border-green-400 transition-colors duration-300">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-zinc-800 leading-tight">{item.name}</h4>
                        <p className="text-zinc-400 text-xs font-medium">{item.role}</p>
                        <div className="flex gap-0.5 mt-1">
                          {[...Array(item.rating)].map((_, i) => (
                            <FaStar key={i} className="text-amber-400 text-xs" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-zinc-500 text-sm leading-relaxed antialiased">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Dot Indicators */}
        <ScrollReveal animation="reveal-fade" delay={400}>
          <div className="flex justify-center gap-2 mt-8">
            {testimonialsData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer hover:scale-125 ${
                  currentIndex === idx ? 'w-8 bg-green-500' : 'w-2 bg-zinc-300 hover:bg-zinc-400'
                }`}
              />
            ))}
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default Testimonials;