import React from "react";
import { Link } from "react-router-dom";
import Heading from "../Heading/Heading";
import Button from "../Button/Button";
import FruitsCat from "../../assets/fruits-and-veggies.png";
import DairyCat from "../../assets/dairy-and-eggs.png";
import SeaFoodCat from "../../assets/meat-and-seafood.png";
import ScrollReveal from "../ScrollReveal/ScrollReveal";

const categoryData = [
  {
    id: 1,
    title: "Fruits & Veggies",
    description:
      "Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits.",
    image: FruitsCat,
    path: "/fruits",
  },
  {
    id: 2,
    title: "Dairy & Eggs",
    description:
      "Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheeses.",
    image: DairyCat,
    path: "/dairy",
  },
  {
    id: 3,
    title: "Meat & SeaFood",
    description:
      "High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more.",
    image: SeaFoodCat,
    path: "/seafood",
  },
];

const Category = () => {
  return (
    <section className="max-w-[1400px] mx-auto px-10 overflow-hidden">
      <div className="py-20">

        {/* Heading */}
        <ScrollReveal animation="reveal-up">
          <Heading highlight="Shop" heading="by Category" />
        </ScrollReveal>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {categoryData.map((card, i) => (
            <ScrollReveal
              key={card.id}
              animation="reveal-up"
              delay={i * 150}
              className="h-full"
            >
              <div className="h-full p-6 rounded-2xl shadow-sm border border-zinc-200 flex flex-col justify-between items-center text-center hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group cursor-pointer">

                {/* Image with zoom on hover */}
                <div className="h-48 w-48 flex items-center justify-center mb-4 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="flex flex-col items-center gap-3 bg-zinc-100 p-4 rounded-2xl w-full group-hover:bg-green-50 transition-colors duration-300">
                  <h3 className="text-xl font-bold text-zinc-800 group-hover:text-green-700 transition-colors duration-200">
                    {card.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-4">
                    {card.description}
                  </p>
                  <Link
                    to={card.path}
                    className="cursor-pointer bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-semibold px-8 py-3 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-in-out tracking-wide"
                  >
                    See All
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;
