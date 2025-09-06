import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ArrowRight, MousePointer, Star, ChevronRight, Send, Facebook, Twitter, Instagram, Quote  } from 'lucide-react';
import { Link } from 'react-router-dom';

const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Marketing Director",
      company: "TechCorp",
      image: "/api/placeholder/100/100",
      rating: 5,
      text: "Working with TYPE F DESIGN transformed our brand identity. Their attention to detail and creative approach exceeded our expectations.",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Startup Founder",
      company: "InnovateLabs",
      image: "/api/placeholder/100/100",
      rating: 5,
      text: "The team delivered exceptional results. Their understanding of our vision and ability to translate it into design was remarkable.",
    },
    {
      id: 3,
      name: "Emma Davis",
      role: "Creative Director",
      company: "ArtisticVibe",
      image: "/api/placeholder/100/100",
      rating: 5,
      text: "I've worked with many designers, but TYPE F DESIGN stands out. Their creative solutions and professional approach make them the best choice.",
    }
  ];
  
  const TestimonialsSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
  
    const nextTestimonial = () => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };
  
    const prevTestimonial = () => {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };
  
    return (
      <section className="py-8 bg-gray-100" id="testimonials">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-2">Client Reviews</h2>
          <p className="text-lg text-center text-gray-700 mb-6 max-w-3xl mx-auto">
            Don't just take our word for it - hear what our clients have to say.
          </p>
  
          <div className="relative max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="grid md:grid-cols-12 gap-6 items-center">
                {/* Left side - Image and details */}
                <div className="md:col-span-4 text-center">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full mx-auto mb-3 object-cover"
                  />
                  <h3 className="text-lg font-bold">{testimonials[currentIndex].name}</h3>
                  <p className="text-sm text-gray-600">{testimonials[currentIndex].role}</p>
                  <p className="text-sm text-yellow-400">{testimonials[currentIndex].company}</p>
                  <div className="flex justify-center gap-1 mt-2">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
  
                {/* Right side - Quote and navigation */}
                <div className="md:col-span-8 relative">
                  <Quote className="text-yellow-400 w-8 h-8 absolute -left-4 -top-4 opacity-50" />
                  <p className="text-lg text-gray-700 mb-4 pt-2">
                    "{testimonials[currentIndex].text}"
                  </p>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex gap-2">
                      {testimonials.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentIndex(index)}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            index === currentIndex ? 'bg-yellow-400 w-6' : 'bg-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={prevTestimonial}
                        className="p-1.5 rounded-full bg-yellow-400 text-white hover:bg-yellow-500 transition duration-300"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={nextTestimonial}
                        className="p-1.5 rounded-full bg-yellow-400 text-white hover:bg-yellow-500 transition duration-300"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  };
export default TestimonialsSection