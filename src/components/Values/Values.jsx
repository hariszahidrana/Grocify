import React from "react";
import Heading from "../Heading/Heading";
import { FaHeart, FaSeedling, FaShieldAlt, FaLeaf } from "react-icons/fa";
import Basket from "../../assets/basket-full-vegetables.png";
import ScrollReveal from "../ScrollReveal/ScrollReveal";

const valuesData = [
  {
    id: 1,
    title: "Trust",
    description: "It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaHeart />,
  },
  {
    id: 2,
    title: "Always Fresh",
    description: "It is a long established fact that a reader will be distracted by the readable.",
    icon: <FaLeaf />,
  },
  {
    id: 3,
    title: "Food Safety",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    icon: <FaShieldAlt />,
  },
  {
    id: 4,
    title: "100% Organic",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    icon: <FaSeedling />,
  },
];

const ValueItem = ({ item, side, delay }) => (
  <ScrollReveal
    animation={side === "left" ? "reveal-left" : "reveal-right"}
    delay={delay}
    className={`flex ${side === "left" ? "flex-row items-center justify-end text-right" : "flex-row-reverse items-center justify-end text-left"} gap-4 mb-16 lg:mb-24`}
  >
    <div className="max-w-[280px]">
      <h3 className="text-2xl font-bold text-zinc-800 mb-2">{item.title}</h3>
      <p className="text-zinc-400 text-sm leading-relaxed">{item.description}</p>
    </div>
    <div className="w-14 h-14 bg-green-500 text-white text-2xl rounded-full flex items-center justify-center shrink-0 shadow-sm hover:scale-110 hover:shadow-md transition-all duration-300 cursor-pointer animate-pulse-ring">
      {item.icon}
    </div>
  </ScrollReveal>
);

const Values = () => {
  const leftValues  = valuesData.slice(0, 2);
  const rightValues = valuesData.slice(2, 4);

  return (
    <section className="bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-10 py-20">

        {/* Heading */}
        <ScrollReveal animation="reveal-up">
          <Heading highlight="Our" heading="Values" />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-14 items-center mt-16">

          {/* Left Column — slides from left */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            {leftValues.map((item, i) => (
              <ValueItem key={item.id} item={item} side="left" delay={i * 200} />
            ))}
          </div>

          {/* Centre Image — scales in */}
          <ScrollReveal
            animation="reveal-scale"
            delay={100}
            className="flex justify-center items-center order-1 lg:order-2 mb-12 lg:mb-0"
          >
            <img
              src={Basket}
              alt="Fresh grocery basket"
              className="max-h-[380px] lg:max-h-[460px] w-auto object-contain hover:scale-105 transition-transform duration-500"
            />
          </ScrollReveal>

          {/* Right Column — slides from right */}
          <div className="flex flex-col justify-center order-3">
            {rightValues.map((item, i) => (
              <ValueItem key={item.id} item={item} side="right" delay={i * 200} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Values;