import React from 'react';
import Button from '../Button/Button';
import FreshFruits from '../../assets/fresh-fruits.png';
import ScrollReveal from '../ScrollReveal/ScrollReveal';

const Cta = () => {
  return (
    <section
      className='bg-zinc-100 bg-cover bg-center bg-no-repeat relative overflow-hidden'
      style={{ backgroundImage: `url(${FreshFruits})` }}
    >
      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px]" />

      <div className='relative flex max-w-[1400px] mx-auto py-10 px-10 items-center'>

        {/* Large discount number — slides from left */}
        <ScrollReveal animation="reveal-left" delay={0}>
          <span className='text-9xl text-green-500 font-bold -rotate-90 h-fit self-center select-none drop-shadow-lg'>
            20%
          </span>
        </ScrollReveal>

        {/* Text block — slides from left with delay */}
        <ScrollReveal animation="reveal-left" delay={150} className="max-w-[700px]">
          <h3 className='text-5xl sm:text-7xl text-zinc-800 font-bold leading-tight'>
            First Order <span className="text-green-500">Discount!</span>
          </h3>
          <p className='text-zinc-600 py-5 text-base sm:text-lg max-w-[500px]'>
            Enjoy an exclusive first order discount on our grocery website! Shop
            fresh essentials and save big on your first purchase. Fast delivery
            and quality guaranteed.
          </p>
          <div className="hover:scale-105 transition-transform duration-200 w-fit">
            <Button content="Get A Discount" />
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default Cta;
