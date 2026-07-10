import React from "react";
import Banner from "../Banner/Banner";
import ProductsList from "../ProductList/ProductsList";
import ProductCard from "../ProductCard/ProductCard";

const CategoryPage = ({ title, bgImage, categories = [] }) => {
  const filteredItems =
    categories.includes("All") || categories.length === 0
      ? ProductsList
      : ProductsList.filter((item) =>
          categories.some(
            (category) => item.category.toLowerCase() === category.toLowerCase()
          )
        );

  const renderProducts = filteredItems.map((product) => (
    <ProductCard
      key={product.id || product.name}
      product={product}
    />
  ));

  return (
    <div>
      <Banner title={title} bgImage={bgImage} />
      <div className="max-w-[1400px] mx-auto py-15 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {renderProducts}
      </div>
    </div>
  );
};

export default CategoryPage;
