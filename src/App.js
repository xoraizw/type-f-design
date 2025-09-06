import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ArrowRight, MousePointer, Star, ChevronRight, Send, Facebook, Twitter, Instagram, Quote  } from 'lucide-react';
import { Link } from 'react-router-dom';
import Image from './t.png'
import LogoImg from './w.png'
import { Menu, X } from 'lucide-react';

import Service_Apparel from './service-apparel.png'
import Service_Draw from './service-draw.png'
import Service_Flyer from './service-flyer.png'
import Service_Label from './service-label.png'
import Service_Logo from './service-logo.png'
import Service_Poster from './service-poster.png'
import Service_Social from './service-social.png'
import Service_Wrap from './service-wrap.png'

import portfoliosmall from './portfoliosmall.jpg'
import portfoliobig from './portfoliobig.jpg'


const services = [
  { title: 'Car Wrap Design', image: '/api/placeholder/800/400' },
  { title: 'Business Cards', image: './t.png' },
  { title: 'Logo Design', image: './t.png' },
  { title: 'Branding', image: './t.png' },
];

const Hero = () => {
  const words = ['Logo', 'Poster', 'Drawing', 'Social Media Post'];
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
    <div className="relative bg-white overflow-hidden">
      {/* Main content */}
      <div className="relative container mx-auto px-4 flex flex-col items-center justify-center min-h-[70vh] md:min-h-[70vh] lg:min-h-[70vh] pt-2 md:pt-4">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-3 md:mb-4">
            Transforming Your Ideas into a
            {/* <br /> */}
            <div className="relative inline-block ml-2 md:ml-4">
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
          <p className="text-lg md:text-xl text-gray-600 mb-6 md:mb-8 max-w-md md:max-w-2xl mx-auto">
            I craft meaningful digital experiences through innovative design and development,
            turning your vision into reality with precision and creativity.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-row justify-center gap-3 md:gap-4">
            <a 
              href="#portfolio" 
              className="inline-flex items-center px-6 py-3 md:px-8 md:py-4 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transition duration-300 shadow-lg hover:shadow-xl"
            >
              View Portfolio
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <a 
              href="#contact" 
              className="inline-flex items-center px-6 py-3 md:px-8 md:py-4 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-yellow-400 hover:text-yellow-500 transition duration-300"
            >
              Contact Me
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <MousePointer className="w-5 h-5 md:w-6 md:h-6 text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );
};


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
                <h3 className="text-lg font-bold">{testimonials[currentIndex].name}</h3>
                <p className="text-sm text-yellow-400">{testimonials[currentIndex].company}</p>
              </div>

              {/* Right side - Quote and navigation */}
              <div className="md:col-span-8 relative">
                <Quote className="text-yellow-400 w-8 h-8 absolute -left-4 -top-4 opacity-50" />
                <div 
                  className="text-lg text-gray-700 mb-4 pt-2 h-24 overflow-y-auto" 
                  style={{ maxHeight: '6rem' }}
                >
                  "{testimonials[currentIndex].text}"
                </div>
                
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


const servicesData = [
  {
    title: 'Label and Packaging Design',
    description: 'Creative solutions for all your printing needs',
    image: Service_Label // Replace with your actual image path
  },
  {
    title: 'Apparel Design',
    description: 'Stylish and custom designs for clothing and accessories',
    image: Service_Apparel
  },
  {
    title: 'Drawing Design',
    description: 'Artistic and professional illustrations tailored to your needs',
    image: Service_Draw
  },
  {
    title: 'Logo Design',
    description: 'Unique and memorable logo creation for your brand',
    image: Service_Logo
  },
  {
    title: 'Flyer Design',
    description: 'Eye-catching and informative flyer designs',
    image: Service_Flyer
  },
  {
    title: 'Social Media',
    description: 'Compelling designs to boost your online presence',
    image: Service_Social
  },
  {
    title: 'Car Wraps Design',
    description: 'Dynamic and impactful vehicle branding designs',
    image: Service_Wrap
  },
  {
    title: 'Poster Design',
    description: 'Bold and vibrant posters to make a lasting impression',
    image: Service_Poster
  }
];


const portfolioCategories = [
  { id: 'all', label: 'All Work' },
  { id: 'graphic', label: 'Graphic Design' },
  { id: 'ui', label: 'UI/UX Design' },
  { id: 'web', label: 'Websites' },
];

const portfolioItems = [
  { title: 'Business Card & Stationary', category: 'graphic', image: portfoliosmall },
  { title: 'Car Wrap', category: 'graphic', image: Image },
  { title: 'Window Display', category: 'graphic', image: Image },
  { title: 'Website Redesign', category: 'web', image: Image },
  { title: 'Mobile App Interface', category: 'ui', image: Image },
  { title: 'Brand Identity', category: 'graphic', image: Image },
  { title: 'E-commerce Platform', category: 'web', image: Image },
  { title: 'Dashboard Design', category: 'ui', image: Image },
  { title: 'Social Media Campaign', category: 'graphic', image: Image },
];

const ServiceCard = ({ title, description, image, onClick }) => (
  <div 
    className="group relative rounded-lg overflow-hidden shadow-lg bg-white h-full cursor-pointer"
    onClick={onClick}
  >
    <div className="aspect-w-16 aspect-h-9 sm:aspect-w-4 sm:aspect-h-3">
      <img 
        src={image} 
        alt={title}
        className="w-full h-full object-cover transition duration-300 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition duration-300">
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="text-xl sm:text-2xl font-bold mb-2">{title}</h3>
          <p className="text-sm opacity-90">{description}</p>
        </div>
      </div>
    </div>
  </div>
);

// Updated ServicesSlider Component
const ServicesSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(4);
  const [slideWidth, setSlideWidth] = useState(100);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    const updateLayout = () => {
      if (window.innerWidth < 640) {
        setItemsToShow(1);
        setSlideWidth(100);
      } else if (window.innerWidth < 1024) {
        setItemsToShow(2);
        setSlideWidth(50);
      } else {
        setItemsToShow(4);
        setSlideWidth(25);
      }
    };

    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, []);

  const next = () => {
    setCurrentIndex((prev) => {
      const maxIndex = servicesData.length - itemsToShow;
      const nextIndex = prev + 1;
      return nextIndex > maxIndex ? 0 : nextIndex;
    });
  };

  const prev = () => {
    setCurrentIndex((prev) => {
      const maxIndex = servicesData.length - itemsToShow;
      const nextIndex = prev - 1;
      return nextIndex < 0 ? maxIndex : nextIndex;
    });
  };

  const goToSlide = (index) => {
    setCurrentIndex(index * itemsToShow);
  };

  const openModal = (service) => {
    setSelectedService(service);
  };

  const closeModal = () => {
    setSelectedService(null);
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
              style={{
                transform: `translateX(-${(currentIndex / itemsToShow) * 100}%)`,
              }}
            >
              {servicesData.map((service, index) => (
                <div 
                  key={index}
                  className="px-2 sm:px-4 flex-shrink-0"
                  style={{ width: `${slideWidth}%` }}
                >
                  <ServiceCard 
                    {...service} 
                    onClick={() => openModal(service)}
                  />
                </div>
              ))}
            </div>
          </div>
          
          {/* Navigation buttons */}
          <button 
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-yellow-400 rounded-full p-2 shadow-lg hover:bg-yellow-500 transition duration-300 z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft className="text-white" size={24} />
          </button>
          
          <button 
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-yellow-400 rounded-full p-2 shadow-lg hover:bg-yellow-500 transition duration-300 z-10"
            aria-label="Next slide"
          >
            <ChevronRight className="text-white" size={24} />
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center mt-6 gap-2">
            {Array.from({ length: Math.ceil(servicesData.length / itemsToShow) }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  Math.floor(currentIndex / itemsToShow) === index 
                    ? 'bg-yellow-400 w-6' 
                    : 'bg-gray-300'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Modal */}
        <ImageModal
          isOpen={selectedService !== null}
          image={selectedService?.image}
          title={selectedService?.title}
          onClose={closeModal}
        />
      </div>
    </section>
  );
};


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
  <section className="py-16 bg-white-100" id="stats">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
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

const Logo = () => (
  <div className="flex items-center justify-center text-4xl font-bold">
    <img src={LogoImg} alt="Logo" className="h-20 w-auto" />
    {/* <span>TYPE</span>
    <span className="mx-2 px-2 border-2 border-yellow-400">F</span>
    <span>DESIGN</span> */}
  </div>
);

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="my-4 relative">
      {/* Hamburger menu button - only visible on mobile */}
      <button
        onClick={toggleMenu}
        className="md:hidden absolute right-4 top-0 z-50"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </button>

      {/* Navigation links */}
      <ul className={`
        flex flex-col md:flex-row items-center
        md:space-x-6 md:justify-center
        ${isOpen ? 'flex' : 'hidden md:flex'}
        ${isOpen ? 'fixed md:relative inset-0 bg-white z-40' : ''}
        ${isOpen ? 'justify-center space-y-6 md:space-y-0' : ''}
      `}>
        <li><Link to="/" className="hover:text-yellow-400 transition duration-300" onClick={() => setIsOpen(false)}>Home</Link></li>
        <li><a href="#portfolio" className="hover:text-yellow-400 transition duration-300" onClick={() => setIsOpen(false)}>Portfolio</a></li>
        <li><a href="#services" className="hover:text-yellow-400 transition duration-300" onClick={() => setIsOpen(false)}>Services</a></li>
        <li><Link to="/shop" className="hover:text-yellow-400 transition duration-300" onClick={() => setIsOpen(false)}>Shop</Link></li>
        <li><a href="#about" className="hover:text-yellow-400 transition duration-300" onClick={() => setIsOpen(false)}>About</a></li>
        <li><a href="#contact" className="hover:text-yellow-400 transition duration-300" onClick={() => setIsOpen(false)}>Contact</a></li>
      </ul>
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

const AboutMe = () => (
  <section className="py-16 bg-gray-100" id="about">
    <div className="container mx-auto px-4">
      <h2 className="text-4xl font-bold mb-8 text-center">About Me</h2>
      <div className="flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-8 md:mb-0">
          <img src="/api/placeholder/400/400" alt="Designer" className="rounded-full w-64 h-64 object-cover mx-auto" />
        </div>
        <div className="md:w-1/2">
          <p className="text-lg leading-relaxed">
            Hi, I'm [Your Name], a passionate graphic designer with over [X] years of experience. I specialize in creating visually stunning designs that tell compelling stories and drive results. My approach combines creativity with strategic thinking to deliver unique solutions for each client.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const ImageModal = ({ isOpen, image, title, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Overlay with blur effect */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      
      {/* Modal Content */}
      <div 
        className="relative max-w-7xl max-h-[90vh] mx-4 animate-fade-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:text-yellow-400 transition-colors duration-300"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        {/* Image container */}
        <div className="bg-white rounded-lg overflow-hidden shadow-2xl">
          <img
            src={image}
            alt={title}
            className="w-full h-auto max-h-[80vh] object-contain"
          />
          {title && (
            <div className="p-4 bg-white">
              <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [modalImage, setModalImage] = useState(null);

  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  const openModal = (item) => {
    setModalImage(item);
  };

  const closeModal = () => {
    setModalImage(null);
  };

  return (
    <section className="py-16" id="portfolio">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-8 text-center">Portfolio</h2>
        
        <div className="flex justify-center mb-8 space-x-2 sm:space-x-4 flex-wrap">
          {portfolioCategories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-4 py-1 sm:px-6 sm:py-2 rounded-full transition-all duration-300 text-sm sm:text-base ${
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
              className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer"
              onClick={() => openModal(item)}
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

        <ImageModal
          isOpen={modalImage !== null}
          image={portfoliobig}
          title={modalImage?.title}
          onClose={closeModal}
        />
      </div>
    </section>
  );
};

const Shop = () => (
  <section className="py-16 bg-gray-100" id="shop">
    <div className="container mx-auto px-4">
      <h2 className="text-4xl font-bold mb-8 text-center">Shop</h2>
      {/* Placeholder for Shop items */}
    </div>
  </section>
);

const ContactUs = () => (
  <section className="py-16" id="contact">
    <div className="container mx-auto px-4">
      <h2 className="text-4xl font-bold mb-8 text-center">Contact Us</h2>
      <form className="max-w-lg mx-auto">
        <div className="mb-4">
          <label className="block text-lg font-semibold mb-2">Name</label>
          <input type="text" className="w-full p-3 border rounded" />
        </div>
        <div className="mb-4">
          <label className="block text-lg font-semibold mb-2">Email</label>
          <input type="email" className="w-full p-3 border rounded" />
        </div>
        <div className="mb-4">
          <label className="block text-lg font-semibold mb-2">Message</label>
          <textarea className="w-full p-3 border rounded" rows="5"></textarea>
        </div>
        <button type="submit" className="w-full p-3 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition duration-300 flex justify-center items-center">
          <Send className="mr-2" /> Send Message
        </button>
      </form>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-gray-900 text-white py-8">
    <div className="container mx-auto px-4 text-center">
      <p>&copy; {new Date().getFullYear()} TYPE F DESIGN. All rights reserved.</p>
      <div className="flex justify-center space-x-4 mt-4">
        <a href="#" className="text-white hover:text-yellow-400 transition duration-300"><Facebook /></a>
        <a href="#" className="text-white hover:text-yellow-400 transition duration-300"><Twitter /></a>
        <a href="#" className="text-white hover:text-yellow-400 transition duration-300"><Instagram /></a>
      </div>
    </div>
  </footer>
);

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
      <AboutMe />
      <Portfolio />
      <TestimonialsSection />
      <ContactUs />
    </main>
    <Footer />
  </div>
);

export default App;