import React, { useState } from 'react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const categories = [
    { id: 'all', label: 'All Work' },
    { id: 'graphic', label: 'Graphic Design' },
    { id: 'ui', label: 'UI/UX Design' },
    { id: 'web', label: 'Websites' }
  ];

  const portfolioItems = [
    { 
      title: 'Business Card & Stationary',
      category: 'graphic',
      image: '/api/placeholder/600/400'
    },
    { 
      title: 'Car Wrap Design',
      category: 'graphic',
      image: '/api/placeholder/600/400'
    },
    { 
      title: 'Website Redesign',
      category: 'web',
      image: '/api/placeholder/600/400'
    },
    { 
      title: 'Mobile App Interface',
      category: 'ui',
      image: '/api/placeholder/600/400'
    },
    { 
      title: 'Brand Identity',
      category: 'graphic',
      image: '/api/placeholder/600/400'
    },
    { 
      title: 'E-commerce Platform',
      category: 'web',
      image: '/api/placeholder/600/400'
    },
    { 
      title: 'Dashboard Design',
      category: 'ui',
      image: '/api/placeholder/600/400'
    },
    { 
      title: 'Social Media Campaign',
      category: 'graphic',
      image: '/api/placeholder/600/400'
    }
  ];

  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 to-gray-800" id="portfolio">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 text-white">Our Portfolio</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-6 py-3 rounded-full transition-all duration-300 ${
                  activeFilter === category.id
                    ? 'bg-yellow-400 text-gray-900 shadow-lg'
                    : 'bg-gray-700 text-white hover:bg-gray-600'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-yellow-400 uppercase text-sm tracking-wider">
                    {categories.find(cat => cat.id === item.category)?.label}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;