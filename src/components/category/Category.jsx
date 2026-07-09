import React from "react";
import Heading from "../Heading/Heading";
import Button from "../Button/Button"; 
import FruitsCat from "../../assets/fruits-and-veggies.png";
import DairyCat from "../../assets/dairy-and-eggs.png";
import SeaFoodCat from "../../assets/meat-and-seafood.png";
const categoryData = [
  {
    id: 1,
    title: "Fruits & Veggies",
    description: "Fresh, organic produce sourced daily from local farms.Explore a wide range of seasonal fruits.",
    image: FruitsCat,
  },
  {
    id: 2,
    title: "Dairy & Eggs",
    description: "Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheeses.",
    image: DairyCat,
  },
  {
    id: 3,
    title: "Meat & SeaFood",
    description: "High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more.",
    image: SeaFoodCat,
  },
];

const Category = () => {
  return (
    <section className="max-w-[1400px] mx-auto px-10">
      <div className="py-20">
        <Heading highlight="Shop" heading="by Category" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 ">
          {categoryData.map((card) => (
            <div key={card.id} className=" p-6 rounded-2xl shadow-sm border border-zinc-200 flex flex-col justify-between items-center text-center hover:shadow-md transition-shadow">
              
              <div className="h-48 w-48 flex items-center justify-center mb-4">
                <img src={card.image} alt={card.title} className="max-h-full max-w-full object-contain" />
              </div>
              
              <div className="flex flex-col items-center gap-3 bg-zinc-100 p-4 rounded-2xl">
                <h3 className="text-xl font-bold text-zinc-800">{card.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed mb-4">{card.description}</p>
                <Button content="See All"/>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;