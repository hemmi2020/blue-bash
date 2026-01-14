'use client';
import { useState, useEffect } from 'react';

export default function Hero() {
  const [currentText, setCurrentText] = useState(0);
  const texts = [
    "Premium Quality Products",
    "Professional Services", 
    "Exceptional Customer Experience"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-32 pt-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
        style={{ backgroundImage: 'url(/background.png)' }}
      ></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="text-5xl font-bold mb-6 animate-fade-in mt-10">Welcome to Blue Bash</h2>
        <div className="h-16 mb-8">
          <p className="text-xl max-w-2xl mx-auto transition-all duration-500 ease-in-out">
            Discover {texts[currentText]} designed to exceed your expectations.
          </p>
        </div>
        <button 
          onClick={scrollToProducts}
          className="bg-white text-blue-800 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-lg"
        >
          Explore Products
        </button>
      </div>
    </section>
  );
}