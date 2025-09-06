import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ArrowRight, MousePointer, Star, ChevronRight, Send, Facebook, Twitter, Instagram, Quote  } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
    { title: 'Car Wrap Design', image: '/api/placeholder/800/400' },
    { title: 'Business Cards', image: './t.png' },
    { title: 'Logo Design', image: './t.png' },
    { title: 'Branding', image: './t.png' },
  ];
const servicesData = [
    {
      title: 'Print Design',
      description: 'Creative solutions for all your printing needs',
    },
    {
      title: 'Web Development',
      description: 'Modern and responsive website development',
    },
    {
      title: 'Branding Design',
      description: 'Complete brand identity and strategy',
    },
    {
      title: 'Logo Design',
      description: 'Unique and memorable logo creation',
    },
    {
      title: 'UI/UX Design',
      description: 'User-centered interface design',
    },
    {
      title: 'Social Media',
      description: 'Engaging social media content design',
    }
  ];
const ServiceCard = ({ title, description }) => (
    <div className="group relative rounded-lg overflow-hidden shadow-lg bg-white">
      <div className="h-64 relative overflow-hidden">
        <img 
          src="/api/placeholder/400/400" 
          alt={title}
          className="w-full h-full object-cover transition duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <h3 className="text-2xl font-bold mb-2">{title}</h3>
            <p className="text-sm opacity-90">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
  
  const ServicesSlider = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const itemsToShow = 4;
  
    const next = () => {
      setCurrentIndex((prev) => 
        prev + itemsToShow >= servicesData.length ? 0 : prev + 1
      );
    };
  
    const prev = () => {
      setCurrentIndex((prev) => 
        prev === 0 ? servicesData.length - itemsToShow : prev - 1
      );
    };
  
    return (
      <section className="py-16 bg-gray-100" id="our-work">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">Our Services</h2>
          <p className="text-xl text-center text-gray-700 mb-12 max-w-3xl mx-auto">
            Each project is executed with precision, ensuring quality and meeting client requirements.
          </p>
          
          <div className="relative">
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * (100 / itemsToShow)}%)` }}
              >
                {servicesData.map((service, index) => (
                  <div 
                    key={index}
                    className="w-1/4 flex-shrink-0 px-4"
                  >
                    <ServiceCard {...service} />
                  </div>
                ))}
              </div>
            </div>
            
            <button 
              onClick={prev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-yellow-400 rounded-full p-2 shadow-lg hover:bg-yellow-500 transition duration-300"
            >
              <ChevronLeft className="text-white" size={24} />
            </button>
            
            <button 
              onClick={next}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-yellow-400 rounded-full p-2 shadow-lg hover:bg-yellow-500 transition duration-300"
            >
              <ChevronRight className="text-white" size={24} />
            </button>
          </div>
        </div>
      </section>
    );
  };
export default ServicesSlider