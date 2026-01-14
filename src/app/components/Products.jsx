'use client';
import { useState } from 'react';
import Image from 'next/image';

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filter, setFilter] = useState('all');

  const products = [
    {
      id: 1,
      image: "/Gemini_Generated_Image_bcdu61bcdu61bcdu.png",
      title: "Premium Collection",
      description: "High-quality products crafted with precision and care.",
      category: "premium",
      price: "$299",
      features: ["Premium Materials", "Handcrafted", "Limited Edition"]
    },
    {
      id: 2,
      image: "/Gemini_Generated_Image_ds9g0ads9g0ads9g.png",
      title: "Professional Series",
      description: "Professional-grade solutions for demanding applications.",
      category: "professional",
      price: "$199",
      features: ["Industrial Grade", "Certified Quality", "Extended Warranty"]
    },
    {
      id: 3,
      image: "/Gemini_Generated_Image_e49a42e49a42e49a.png",
      title: "Elite Range",
      description: "Exclusive products designed for discerning customers.",
      category: "elite",
      price: "$399",
      features: ["Exclusive Design", "Premium Support", "Lifetime Guarantee"]
    },
    {
      id: 4,
      image: "/Gemini_Generated_Image_vv7j8hvv7j8hvv7j.png",
      title: "Signature Line",
      description: "Our flagship products representing the best of Blue Bash.",
      category: "signature",
      price: "$499",
      features: ["Flagship Quality", "Custom Options", "VIP Service"]
    }
  ];

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(product => product.category === filter);

  return (
    <section id="products" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">Our Products</h2>
        
        {/* Filter Buttons */}
        <div className="flex justify-center mb-12 space-x-4">
          {['all', 'premium', 'professional', 'elite', 'signature'].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full capitalize transition-all ${
                filter === category 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-white text-gray-600 hover:bg-blue-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div 
              key={product.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <Image
                src={product.image}
                alt={product.title}
                width={300}
                height={200}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-blue-600">{product.price}</span>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Product Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold">{selectedProduct.title}</h3>
                  <button 
                    onClick={() => setSelectedProduct(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                <p className="text-gray-600 mb-4">{selectedProduct.description}</p>
                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Features:</h4>
                  <ul className="list-disc list-inside space-y-1">
                    {selectedProduct.features.map((feature, index) => (
                      <li key={index} className="text-gray-600">{feature}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-3xl font-bold text-blue-600">{selectedProduct.price}</span>
                  <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}