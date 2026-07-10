import React from "react";
import Heading from "../Heading/Heading";
import { TbCircleNumber1Filled, TbCircleNumber2Filled, TbCircleNumber3Filled, TbCircleNumber4Filled } from "react-icons/tb";
import { PiPlantLight, PiFactory } from "react-icons/pi";
import { SlBadge } from "react-icons/sl";
import { CiDeliveryTruck } from "react-icons/ci";
import ScrollReveal from "../ScrollReveal/ScrollReveal";

const stepsData = [
  { id: 1, number: <TbCircleNumber1Filled />, title: "Sourcing",        para: "We partner with certified local farms to source only the finest organic produce.",  icon: <PiPlantLight />   },
  { id: 2, number: <TbCircleNumber2Filled />, title: "Manufacturing",   para: "Every batch is carefully processed in our state-of-the-art quality facility.",       icon: <PiFactory />      },
  { id: 3, number: <TbCircleNumber3Filled />, title: "Quality Control", para: "12-point inspection and grading ensures only perfect produce reaches your door.",    icon: <SlBadge />        },
  { id: 4, number: <TbCircleNumber4Filled />, title: "Logistics",       para: "Cold-chain, GPS-tracked delivery gets your order to you fresh, same day.",           icon: <CiDeliveryTruck />},
];

const OurProcess = () => {
  return (
    <section className="overflow-hidden">
      <div className="max-w-[1400px] mx-auto py-24 px-10">

        {/* Section Header */}
        <ScrollReveal animation="reveal-up">
          <div className="w-fit mr-auto mb-4">
            <Heading highlight="Our" heading="Process" />
          </div>
        </ScrollReveal>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-6 mt-12 min-h-[400px] items-start relative">
          {stepsData.map((item, index) => {
            const isEvenStep = (index + 1) % 2 === 0;
            return (
              <ScrollReveal
                key={item.id}
                animation="reveal-up"
                delay={index * 150}
                className={`flex flex-col items-center relative w-full max-w-[260px] mx-auto ${
                  isEvenStep ? "lg:-mt-12 lg:mb-12" : "lg:mt-24"
                }`}
              >
                {/* Step Number Bubble */}
                <div className="w-16 h-16 rounded-full border-2 border-dashed border-zinc-500 bg-white text-zinc-800 text-2xl font-black flex items-center justify-center select-none shadow-sm mb-6 z-10 hover:border-green-400 hover:text-green-500 hover:scale-110 transition-all duration-300">
                  {item.number}
                </div>

                {/* Content Card */}
                <div className="flex gap-4 items-start w-full bg-white p-4 rounded-2xl border border-zinc-100 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group cursor-pointer">
                  {/* Icon Badge */}
                  <div className="w-12 h-12 bg-green-500 text-white text-xl rounded-full flex items-center justify-center shrink-0 shadow-sm shadow-green-200 group-hover:scale-110 group-hover:shadow-green-300 transition-all duration-300">
                    {item.icon}
                  </div>

                  {/* Text */}
                  <div className="flex flex-col gap-1 text-left">
                    <h4 className="text-lg font-bold text-zinc-800 leading-snug group-hover:text-green-700 transition-colors duration-200">
                      {item.title}
                    </h4>
                    <p className="text-zinc-500 text-xs leading-relaxed">{item.para}</p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default OurProcess;
