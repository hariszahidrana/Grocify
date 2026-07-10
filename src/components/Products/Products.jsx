import { useState } from "react";
import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import Heading from "../Heading/Heading";
import ProductsList from "../ProductList/ProductsList";
import ProductCard from "../ProductCard/ProductCard";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import { selectSearchQuery } from "../../store/slices/searchSlice";

const Products = () => {
  const categories = ["All", "Fruits", "Vegetables", "Dairy", "SeaFood"];
  const [activeTab, setActiveTab] = useState("All");
  const searchQuery = useSelector(selectSearchQuery);

  const categoryFiltered = ProductsList.filter((product) => {
    if (activeTab === "All") return true;
    return product.category.toLowerCase() === activeTab.toLowerCase();
  });

  const filteredProducts = searchQuery.trim()
    ? categoryFiltered.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : categoryFiltered;

  return (
    <section className="overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-10 py-20">

        {/* Heading */}
        <ScrollReveal animation="reveal-up">
          <Heading highlight="Our" heading="Products" />
        </ScrollReveal>

        {/* Tabs */}
        <ScrollReveal animation="reveal-up" delay={150}>
          <div className="flex gap-3 md:gap-4 justify-center mt-10 flex-wrap">
            {categories.map((category) => (
              <button
                onClick={() => setActiveTab(category)}
                className={`px-6 py-2 text-base font-semibold rounded-full transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95 ${
                  activeTab === category
                    ? "bg-gradient-to-r from-green-500 to-green-400 text-white shadow-md scale-105"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-800"
                }`}
                key={category}
              >
                {category}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Product Grid — each card staggers in */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-12">
          {filteredProducts.map((product, index) => (
            <ScrollReveal
              key={product.id || product.name}
              animation="reveal-up"
              delay={100 + (index % 4) * 100}
              className="h-full"
            >
              <ProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>

        {/* View All CTA */}
        <ScrollReveal animation="reveal-up" delay={200}>
          <div className="pt-10 mx-auto w-fit">
            <Link
              to="/allproducts"
              className="cursor-pointer bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-semibold px-8 py-3 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-in-out tracking-wide"
            >
              View All
            </Link>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default Products;
