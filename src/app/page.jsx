'use client';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Products from './components/Products.jsx';
import Features from './components/Features.jsx';
import Contact from './components/Contact.jsx';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Products />
      <Features />
      
      {/* About Section */}
      <section id="about" className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8 text-gray-800">About Blue Bash</h2>
            <p className="text-lg text-gray-600 mb-6">
              Blue Bash is a leading provider of premium products and professional services.
              With years of experience and a commitment to excellence, we deliver solutions
              that meet the highest standards of quality and reliability.
            </p>
            <p className="text-lg text-gray-600">
              Our team of experts works tirelessly to ensure that every product and service
              we offer exceeds customer expectations and drives success for our clients.
            </p>
          </div>
        </div>
      </section>

      <Contact />
      
      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-6 text-center">
          <p>&copy; 2024 Blue Bash. All rights reserved.</p>
          <div className="mt-4 space-x-6">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}