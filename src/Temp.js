import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from './Hero';
import TestimonialsSection from './Testimonials';
import ServicesSlider from './Services';
import ContactUs from './ContactUs';
import AboutMe from './AboutMe';
import Portfolio from './Portfolio';
import Footer from './Footer';

const AnimatedCounter = ({ end, duration }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const increment = end / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            setCount(Math.floor(start));
            if (start >= end) {
              clearInterval(timer);
              setCount(end);
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => {
      if (countRef.current) {
        observer.unobserve(countRef.current);
      }
    };
  }, [end, duration]);

  return <span ref={countRef}>{count.toLocaleString()}</span>;
};

const Stats = () => (
  <section className="py-16 bg-gray-100" id="stats">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center">
        <div>
          <h3 className="text-4xl font-bold mb-2">
            <AnimatedCounter end={10000} duration={2000} />+
          </h3>
          <p className="text-xl">Satisfied Customers</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold mb-2">
            <AnimatedCounter end={500} duration={2000} />+
          </h3>
          <p className="text-xl">Projects Completed</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold mb-2">
            <AnimatedCounter end={50} duration={2000} />+
          </h3>
          <p className="text-xl">Awards Won</p>
        </div>
      </div>
    </div>
  </section>
);

const BrandsWorkedWith = () => (
  <section className="py-16" id="brands">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-8 text-center">Brands I've Worked With</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
        {['Apple', 'Google', 'Amazon', 'Microsoft'].map((brand, index) => (
          <div key={index} className="flex items-center justify-center">
            <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-xl font-bold">{brand}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const services = [
  { title: 'Car Wrap Design', image: '/api/placeholder/800/400' },
  { title: 'Business Cards', image: './t.png' },
  { title: 'Logo Design', image: './t.png' },
  { title: 'Branding', image: './t.png' },
];

const Logo = () => (
  <div className="flex items-center justify-center text-4xl font-bold">
    <span>TYPE</span>
    <span className="mx-2 px-2 border-2 border-yellow-400">F</span>
    <span>DESIGN</span>
  </div>
);

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="my-4">
      {/* Desktop Navigation */}
      <div className="hidden md:flex justify-center items-center space-x-6">
        <ul className="flex space-x-6">
          <li><Link to="/" className="hover:text-yellow-400 transition duration-300">Home</Link></li>
          <li><a href="#portfolio" className="hover:text-yellow-400 transition duration-300">Portfolio</a></li>
          <li><a href="#services" className="hover:text-yellow-400 transition duration-300">Services</a></li>
          <li><Link to="/shop" className="hover:text-yellow-400 transition duration-300">Shop</Link></li>
          <li><a href="#about" className="hover:text-yellow-400 transition duration-300">About</a></li>
          <li><a href="#contact" className="hover:text-yellow-400 transition duration-300">Contact</a></li>
        </ul>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <button 
          onClick={toggleMenu} 
          className="flex items-center justify-between w-full py-3 px-4 bg-gray-800 text-white rounded-md"
        >
          <span className="text-lg font-semibold">Menu</span>
          {isMenuOpen ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
        </button>
        {isMenuOpen && (
          <ul className="flex flex-col space-y-4 mt-4">
            <li><Link to="/" className="hover:text-yellow-400 transition duration-300">Home</Link></li>
            <li><a href="#portfolio" className="hover:text-yellow-400 transition duration-300">Portfolio</a></li>
            <li><a href="#services" className="hover:text-yellow-400 transition duration-300">Services</a></li>
            <li><Link to="/shop" className="hover:text-yellow-400 transition duration-300">Shop</Link></li>
            <li><a href="#about" className="hover:text-yellow-400 transition duration-300">About</a></li>
            <li><a href="#contact" className="hover:text-yellow-400 transition duration-300">Contact</a></li>
          </ul>
        )}
      </div>
    </nav>
  );
};


const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % services.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + services.length) % services.length);
  };

  return (
    <div className="relative w-full h-96 overflow-hidden rounded-lg shadow-lg" id="home">
      {services.map((service, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-500 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
        </div>
      ))}
      <button onClick={prevSlide} className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white bg-opacity-50 rounded-full p-2 transition duration-300 hover:bg-opacity-75">
        <ChevronLeft className="text-black" size={24} />
      </button>
      <button onClick={nextSlide} className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white bg-opacity-50 rounded-full p-2 transition duration-300 hover:bg-opacity-75">
        <ChevronRight className="text-black" size={24} />
      </button>
    </div>
  );
};

const App = () => (
  <div className="font-sans text-gray-900">
    <header className="py-8 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <Logo />
        <Navigation />
      </div>
    </header>
    <main>
      <Hero />
      <ServicesSlider />
      <Stats />
      <BrandsWorkedWith />
      <AboutMe />
      <Portfolio />
      <TestimonialsSection />
      <ContactUs />
    </main>
    <Footer />
  </div>
);

export default App;
