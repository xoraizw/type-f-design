import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ArrowRight, MousePointer, Star, ChevronRight, Send, Facebook, Twitter, Instagram, Quote  } from 'lucide-react';
import { Link } from 'react-router-dom';

const portfolioCategories = [
    { id: 'all', label: 'All Work' },
    { id: 'graphic', label: 'Graphic Design' },
    { id: 'ui', label: 'UI/UX Design' },
    { id: 'web', label: 'Websites' },
  ];
  
  const portfolioItems = [
    { title: 'Business Card & Stationary', category: 'graphic', image: './t.png' },
    { title: 'Car Wrap', category: 'graphic', image: './t.png' },
    { title: 'Window Display', category: 'graphic', image: './t.png' },
    { title: 'Website Redesign', category: 'web', image: './t.png' },
    { title: 'Mobile App Interface', category: 'ui', image: './t.png' },
    { title: 'Brand Identity', category: 'graphic', image: './t.png' },
    { title: 'E-commerce Platform', category: 'web', image: './t.png' },
    { title: 'Dashboard Design', category: 'ui', image: './t.png' },
    { title: 'Social Media Campaign', category: 'graphic', image: './t.png' },
  ];
  const Portfolio = () => {
    const [activeFilter, setActiveFilter] = useState('all');
  
    const filteredItems = activeFilter === 'all' 
      ? portfolioItems 
      : portfolioItems.filter(item => item.category === activeFilter);
  
    return (
      <section className="py-16" id="portfolio">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-8 text-center">Portfolio</h2>
          
          <div className="flex justify-center mb-8 space-x-4">
            {portfolioCategories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  activeFilter === category.id
                    ? 'bg-yellow-400 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
  
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg shadow-lg"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover transition duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-white text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-yellow-400 text-sm uppercase tracking-wider">
                    {portfolioCategories.find(cat => cat.id === item.category)?.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };
export default Portfolio