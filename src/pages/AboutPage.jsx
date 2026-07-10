import React from "react";
import { Link } from "react-router-dom";
import {
  FaSeedling, FaHandshake, FaLeaf, FaShieldAlt,
  FaTruck, FaUsers, FaHeart, FaRecycle,
} from "react-icons/fa";
import Heading from "../components/Heading/Heading";
import ScrollReveal from "../components/ScrollReveal/ScrollReveal";
import HarisImg from "../assets/haris.jpeg";

const coreValues = [
  { id: 1, icon: <FaSeedling />, title: "Farm Fresh", description: "We partner directly with local farms to ensure every item is picked at peak freshness and delivered within 24 hours." },
  { id: 2, icon: <FaShieldAlt />, title: "Quality Assured", description: "Every batch undergoes our rigorous multi-point quality inspection before it ever reaches your doorstep." },
  { id: 3, icon: <FaHeart />, title: "Community First", description: "Supporting local farmers and artisans is at the heart of everything we do — fresh food, stronger communities." },
  { id: 4, icon: <FaTruck />, title: "Lightning Delivery", description: "Our cold-chain logistics network ensures same-day delivery across the city with real-time tracking." },
  { id: 5, icon: <FaRecycle />, title: "Sustainable Packing", description: "100% biodegradable packaging. We are committed to reducing our environmental footprint every single day." },
  { id: 6, icon: <FaHandshake />, title: "Trusted Partnerships", description: "Our supplier relationships are built on transparency, fair pricing, and a shared commitment to quality." },
];

const teamMembers = [
  { id: 1, name: "Muhammad Haris", role: "Founder & CEO", image: HarisImg },
];
const stats = [
  { value: "25+", label: "Product Categories" },
  { value: "10K+", label: "Happy Customers" },
  { value: "50+", label: "Farm Partners" },
  { value: "24h", label: "Delivery Guarantee" },
];

const AboutPage = () => {
  return (
    <main className="overflow-x-hidden">

      {/* ─── Hero (above fold — CSS animation) ─── */}
      <section className="bg-white pt-28 pb-20 px-6 sm:px-10 lg:px-16">
        <div className="max-w-[1400px] mx-auto text-center">
          <span className="inline-block bg-green-100 text-green-600 px-5 py-2 rounded-full text-sm font-semibold mb-6 animate-hero-badge">
            Our Story
          </span>
          <h1
            className="text-4xl sm:text-6xl lg:text-7xl font-black text-zinc-900 leading-tight max-w-4xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.15s" }}
          >
            Freshness You Can{" "}
            <span className="text-green-500">Trust</span>, Every Single Day
          </h1>
          <p
            className="mt-6 text-zinc-500 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            Grocify was born from a simple belief — that everyone deserves access to
            fresh, healthy food without compromise. From farm gates to your front door,
            we obsess over every detail.
          </p>
          <div
            className="mt-10 flex flex-wrap gap-4 justify-center animate-fade-in-up"
            style={{ animationDelay: "0.45s" }}
          >
            <Link to="/" className="bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-semibold px-8 py-3 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
              Shop Now
            </Link>
            <Link to="/contact" className="border-2 border-zinc-200 text-zinc-700 font-semibold px-8 py-3 rounded-full hover:border-green-400 hover:text-green-600 hover:-translate-y-0.5 transition-all duration-200">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Stats Band ─── */}
      <section className="bg-green-500 py-12 px-6 sm:px-10 overflow-hidden">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} animation="reveal-up" delay={i * 120} tag="div">
              <p className="text-4xl sm:text-5xl font-black animate-stat-pop" style={{ animationDelay: `${i * 0.12}s` }}>
                {stat.value}
              </p>
              <p className="text-green-100 text-sm font-semibold mt-1">{stat.label}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ─── Mission & Vision ─── */}
      <section className="bg-zinc-50 py-24 px-6 sm:px-10 lg:px-16 overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <ScrollReveal animation="reveal-up">
            <div className="mb-14 text-center"><Heading highlight="Mission &" heading="Vision" /></div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Mission — slides from left */}
            <ScrollReveal animation="reveal-left" delay={100}>
              <div className="bg-white rounded-3xl p-10 border border-zinc-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group h-full">
                <div className="w-14 h-14 bg-green-500 text-white text-2xl rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <FaLeaf />
                </div>
                <h2 className="text-2xl font-bold text-zinc-800 mb-4">Our Mission</h2>
                <p className="text-zinc-500 text-base leading-relaxed">
                  To democratize access to farm-fresh, organic groceries by building a transparent
                  supply chain that benefits farmers, families, and the planet alike.
                </p>
                <ul className="mt-6 flex flex-col gap-2">
                  {["Zero harmful preservatives", "Traceable sourcing for every product", "Fair prices, fair trade"].map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-zinc-600">
                      <span className="w-2 h-2 bg-green-500 rounded-full shrink-0" />{p}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Vision — slides from right */}
            <ScrollReveal animation="reveal-right" delay={100}>
              <div className="bg-white rounded-3xl p-10 border border-zinc-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group h-full">
                <div className="w-14 h-14 bg-green-500 text-white text-2xl rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <FaUsers />
                </div>
                <h2 className="text-2xl font-bold text-zinc-800 mb-4">Our Vision</h2>
                <p className="text-zinc-500 text-base leading-relaxed">
                  To become South Asia's most trusted fresh-food marketplace — where technology,
                  sustainability, and human connection redefine how communities eat and thrive.
                </p>
                <ul className="mt-6 flex flex-col gap-2">
                  {["Nationwide same-day delivery by 2027", "1 million farm-to-table deliveries", "Carbon-neutral operations by 2028"].map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-zinc-600">
                      <span className="w-2 h-2 bg-green-500 rounded-full shrink-0" />{p}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── Core Values ─── */}
      <section className="bg-white py-24 px-6 sm:px-10 lg:px-16 overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <ScrollReveal animation="reveal-up">
            <div className="mb-14 text-center"><Heading highlight="Core" heading="Values" /></div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, i) => (
              <ScrollReveal key={value.id} animation="reveal-up" delay={100 + (i % 3) * 120}>
                <div className="bg-zinc-50 rounded-2xl p-7 border border-zinc-100 hover:border-green-200 hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group h-full">
                  <div className="w-12 h-12 bg-green-500 text-white text-xl rounded-full flex items-center justify-center mb-5 shadow-sm group-hover:scale-125 group-hover:shadow-green-200 group-hover:shadow-md transition-all duration-300">
                    {value.icon}
                  </div>
                  <h3 className="text-lg font-bold text-zinc-800 mb-2 group-hover:text-green-700 transition-colors">{value.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Team ─── */}
      <section className="bg-zinc-50 py-24 px-6 sm:px-10 lg:px-16 overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <ScrollReveal animation="reveal-up">
            <div className="mb-14 text-center"><Heading highlight="Meet" heading="The Team" /></div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {teamMembers.map((member, i) => (
              <ScrollReveal key={member.id} animation="reveal-scale" delay={i * 150}>
                <div className="flex flex-col items-center text-center group cursor-pointer">
                  <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-md mb-4 group-hover:border-green-400 group-hover:shadow-green-200 group-hover:shadow-lg transition-all duration-300">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <h4 className="text-lg font-bold text-zinc-800 group-hover:text-green-700 transition-colors duration-200">{member.name}</h4>
                  <p className="text-sm text-green-500 font-semibold">{member.role}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Band ─── */}
      <section className="bg-green-500 py-16 px-6 sm:px-10 text-center overflow-hidden">
        <ScrollReveal animation="reveal-up">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Ready to eat fresher?</h2>
            <p className="text-green-100 text-base mb-8">Join thousands of happy families who get groceries delivered fresh every day.</p>
            <Link to="/" className="inline-block bg-white text-green-600 font-bold px-10 py-3.5 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 hover:scale-105">
              Start Shopping
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
};

export default AboutPage;
