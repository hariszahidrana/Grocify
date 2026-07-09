import React from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import Hero from "../Hero/Hero";
import Category from "../category/Category";
import Values from "../Values/Values";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Category/>
      <Values/>
      <Footer />
    </div>
  );
};

export default Home;
