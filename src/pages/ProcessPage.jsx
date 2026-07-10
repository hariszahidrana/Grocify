import React from "react";
import { Link } from "react-router-dom";
import { PiPlantLight, PiFactory } from "react-icons/pi";
import { SlBadge } from "react-icons/sl";
import { CiDeliveryTruck } from "react-icons/ci";
import { FaCheckCircle } from "react-icons/fa";
import { TbCircleNumber1Filled, TbCircleNumber2Filled, TbCircleNumber3Filled, TbCircleNumber4Filled } from "react-icons/tb";
import Heading from "../components/Heading/Heading";
import ScrollReveal from "../components/ScrollReveal/ScrollReveal";

const steps = [
  {
    id: 1, number: <TbCircleNumber1Filled />, icon: <PiPlantLight />,
    title: "Farm Sourcing",    tagline: "Straight from the soil",
    description: "We partner with over 50 certified local farms and cooperatives. Our sourcing team personally visits each farm to verify organic practices, soil quality, and harvesting standards before any product is accepted into our supply chain.",
    highlights: ["50+ certified farm partners", "Seasonal crop calendar alignment", "Zero intermediary procurement"],
  },
  {
    id: 2, number: <TbCircleNumber2Filled />, icon: <PiFactory />,
    title: "Quality Assessment", tagline: "Only the best passes",
    description: "Every incoming batch is processed through our state-of-the-art sorting and inspection facility. Our food scientists grade produce using a proprietary 12-point scoring system on freshness, appearance, weight, and nutrition.",
    highlights: ["12-point quality scoring system", "On-site food science lab", "Rejected items composted, never resold"],
  },
  {
    id: 3, number: <TbCircleNumber3Filled />, icon: <SlBadge />,
    title: "Sustainable Packing", tagline: "Packed with purpose",
    description: "Approved produce is packed in 100% biodegradable, temperature-controlled containers within 2 hours of clearing inspection. Each package is vacuum-sealed and labeled with a freshness guarantee timestamp.",
    highlights: ["100% biodegradable materials", "Cold-chain preservation packaging", "Freshness timestamp on every box"],
  },
  {
    id: 4, number: <TbCircleNumber4Filled />, icon: <CiDeliveryTruck />,
    title: "Instant Delivery", tagline: "At your door in hours",
    description: "Our optimized last-mile delivery network dispatches orders within 30 minutes of packing. GPS-tracked refrigerated vehicles and expert delivery partners ensure your groceries arrive perfectly fresh, every time.",
    highlights: ["Same-day delivery guarantee", "Real-time GPS tracking", "Temperature-monitored transit"],
  },
];

const ProcessPage = () => {
  return (
    <main className="overflow-x-hidden">

      {/* ─── Hero (above fold) ─── */}
      <section className="bg-white pt-32 pb-16 px-6 sm:px-10 lg:px-16">
        <div className="max-w-[1400px] mx-auto text-center">
          <span className="inline-block bg-green-100 text-green-600 px-5 py-2 rounded-full text-sm font-semibold mb-6 animate-hero-badge">
            How It Works
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-zinc-900 leading-tight max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            From <span className="text-green-500">Farm</span> to Your <span className="text-green-500">Door</span>
          </h1>
          <p className="mt-6 text-zinc-500 text-lg max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            Our 4-step process is designed to maintain peak freshness, quality, and sustainability at every stage.
          </p>
        </div>
      </section>

      {/* ─── Desktop Horizontal Timeline ─── */}
      <section className="hidden lg:block py-20 px-10 bg-zinc-50 overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <div className="relative flex items-start justify-between gap-4">
            {/* Connector line */}
            <div className="absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-green-200 z-0" />
            {steps.map((step, i) => (
              <ScrollReveal key={step.id} animation="reveal-up" delay={i * 150} className="relative z-10 flex flex-col items-center w-1/4 group">
                <div className="w-16 h-16 rounded-full bg-white border-2 border-green-400 text-green-500 text-3xl flex items-center justify-center shadow-md mb-6 group-hover:bg-green-500 group-hover:text-white group-hover:border-green-500 group-hover:scale-110 transition-all duration-300">
                  {step.number}
                </div>
                <div className="bg-white rounded-2xl p-6 border border-zinc-100 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 w-full text-center">
                  <div className="w-12 h-12 bg-green-500 text-white text-xl rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                  <h3 className="text-lg font-bold text-zinc-800 mb-1 group-hover:text-green-700 transition-colors">{step.title}</h3>
                  <p className="text-xs text-green-500 font-semibold mb-3">{step.tagline}</p>
                  <p className="text-zinc-500 text-sm leading-relaxed">{step.description.substring(0, 110)}...</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Mobile Vertical Timeline ─── */}
      <section className="py-16 px-6 sm:px-10 bg-zinc-50 lg:hidden overflow-hidden">
        <div className="max-w-[700px] mx-auto">
          {steps.map((step, index) => (
            <ScrollReveal key={step.id} animation="reveal-left" delay={index * 120}>
              <div className="relative pl-14 mb-12 last:mb-0">
                {index < steps.length - 1 && (
                  <div className="absolute left-[22px] top-16 bottom-[-48px] w-0.5 bg-green-200" />
                )}
                <div className="absolute left-0 top-0 w-11 h-11 rounded-full bg-white border-2 border-green-400 text-green-500 text-xl flex items-center justify-center shadow-sm">
                  {step.number}
                </div>
                <div className="bg-white rounded-2xl p-6 border border-zinc-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-green-500 text-white text-lg rounded-full flex items-center justify-center shadow-sm shrink-0">
                      {step.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-zinc-800 leading-tight">{step.title}</h3>
                      <p className="text-xs text-green-500 font-semibold">{step.tagline}</p>
                    </div>
                  </div>
                  <p className="text-zinc-500 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ─── Deep Dive — alternating left/right ─── */}
      <section className="hidden lg:block py-20 px-10 bg-white overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <ScrollReveal animation="reveal-up">
            <div className="mb-14 text-center"><Heading highlight="Step-by-Step" heading="Deep Dive" /></div>
          </ScrollReveal>
          <div className="flex flex-col gap-20">
            {steps.map((step, index) => (
              <div key={step.id} className="grid grid-cols-2 gap-16 items-center">
                {/* Text */}
                <ScrollReveal animation={index % 2 === 0 ? "reveal-left" : "reveal-right"} delay={100} className={index % 2 !== 0 ? "order-2" : "order-1"}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-green-500 text-white text-xl rounded-full flex items-center justify-center shadow-sm">
                      {step.icon}
                    </div>
                    <span className="text-5xl text-green-100 font-black select-none">{`0${step.id}`}</span>
                  </div>
                  <h3 className="text-3xl font-black text-zinc-800 mb-2">{step.title}</h3>
                  <p className="text-green-500 font-semibold text-sm mb-4">{step.tagline}</p>
                  <p className="text-zinc-500 leading-relaxed mb-6">{step.description}</p>
                  <ul className="flex flex-col gap-2.5">
                    {step.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-3 text-sm text-zinc-700">
                        <FaCheckCircle className="text-green-500 shrink-0" />{h}
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>

                {/* Visual */}
                <ScrollReveal animation={index % 2 === 0 ? "reveal-right" : "reveal-left"} delay={200} className={`${index % 2 !== 0 ? "order-1" : "order-2"} flex items-center justify-center`}>
                  <div className="w-full max-w-[380px] aspect-square rounded-3xl bg-gradient-to-br from-green-50 to-green-100 border border-green-200 flex flex-col items-center justify-center gap-4 shadow-inner hover:shadow-lg hover:scale-[1.02] transition-all duration-300">
                    <div className="w-24 h-24 bg-green-500 text-white text-5xl rounded-3xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300">
                      {step.icon}
                    </div>
                    <p className="text-5xl font-black text-green-200 select-none">{`Step ${step.id}`}</p>
                  </div>
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="bg-green-500 py-16 px-6 sm:px-10 text-center overflow-hidden">
        <ScrollReveal animation="reveal-up">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Experience the Grocify difference</h2>
            <p className="text-green-100 text-base mb-8">Fresh produce, delivered with care, every time.</p>
            <Link to="/" className="inline-block bg-white text-green-600 font-bold px-10 py-3.5 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-200">
              Shop Fresh Today
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
};

export default ProcessPage;
