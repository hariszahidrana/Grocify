import React from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import Hero from "../Hero/Hero";
import Category from "../category/Category";
import Values from "../Values/Values";
import Products from "../Products/Products";
import OurProcess from "../OurProcess/OurProcess";
import Cta from "../CTA/Cta";
import Testimonials from "../Testimonials/Testimonials";

const Home = () => {
  return (
    <div>
      <Hero />
      <Category />
      <Values />
      <Products />
      <Cta />
      <OurProcess />
      <Testimonials />
      
    </div>
  );
};

export default Home;
