import React from 'react';

const HeroSection = () => (
  <section className="relative h-screen">
    <img 
      src="/lovable-uploads/c96eebe8-10b4-450c-9738-a7e0d7c1d052.png" 
      alt="LADA Supercar" 
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">LADA SUPERCARS</h1>
        <p className="text-xl">Будущее российского автопрома</p>
      </div>
    </div>
  </section>
);

export default HeroSection;