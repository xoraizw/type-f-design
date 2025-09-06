import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ArrowRight, MousePointer, Star, ChevronRight, Send, Facebook, Twitter, Instagram, Quote  } from 'lucide-react';
import { Link } from 'react-router-dom';
const Hero = () => {
    const words = ['Designer', 'Developer', 'Creator'];
    const [currentWord, setCurrentWord] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
  
    // Handle word rotation
    useEffect(() => {
      setIsVisible(true);
      const interval = setInterval(() => {
        setIsVisible(false);
        setTimeout(() => {
          setCurrentWord((prev) => (prev + 1) % words.length);
          setIsVisible(true);
        }, 500);
      }, 3000);
  
      return () => clearInterval(interval);
    }, []);
  
    return (
      <div className="relative min-h-screen bg-white overflow-hidden">
        {/* Main content */}
        <div className="relative container mx-auto px-4 flex flex-col items-center justify-center min-h-screen">
          <div className="text-center max-w-4xl mx-auto">
            {/* Main heading */}
            <h1 className="text-6xl md:text-7xl font-bold mb-6">
              Transforming Ideas into
              <div className="relative inline-block ml-4">
                <span
                  className={`text-yellow-400 transition-all duration-500 ${
                    isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
                  }`}
                >
                  {words[currentWord]}
                </span>
              </div>
            </h1>
  
            {/* Description */}
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              I craft meaningful digital experiences through innovative design and development,
              turning your vision into reality with precision and creativity.
            </p>
  
            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="inline-flex items-center px-8 py-4 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transition duration-300 shadow-lg hover:shadow-xl">
                View Portfolio
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <button className="inline-flex items-center px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-yellow-400 hover:text-yellow-500 transition duration-300">
                Contact Me
              </button>
            </div>
  
            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
              <MousePointer className="w-6 h-6 text-gray-400" />
            </div>
          </div>
        </div>
      </div>
    );
  };
export default Hero;