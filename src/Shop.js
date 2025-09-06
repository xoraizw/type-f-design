import React from 'react';
import { Construction, Timer, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
const Navigation = () => (
    <nav className="my-4">
      <ul className="flex justify-center space-x-6">
        <li><Link to="/" className="hover:text-yellow-400 transition duration-300">Home</Link></li>
      </ul>
    </nav>
  );
  const Logo = () => (
    <div className="flex items-center justify-center text-4xl font-bold">
      <span>TYPE</span>
      <span className="mx-2 px-2 border-2 border-yellow-400">F</span>
      <span>DESIGN</span>
    </div>
  );
const ShopComingSoon = () => {
  return (
    <>
    <header className="py-8 bg-white shadow-md">
        <div className="container mx-auto px-4">
            <Logo />
            <Navigation />
        </div>
    </header>
      <div className="container mx-auto px-4 py-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Icon */}
          <div className="mb-8">
            <Construction className="w-20 h-20 mx-auto text-yellow-400 animate-bounce" />
          </div>
          
          {/* Main Content */}
          <h2 className="text-5xl font-bold mb-6">
            Our Shop is Coming Soon
          </h2>
          
          <p className="text-xl text-gray-600 mb-12">
            We're working hard to bring you an amazing shopping experience. 
            Stay tuned for exclusive design resources, templates, and more!
          </p>
          
          {/* Features Preview */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Timer className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Launch Countdown</h3>
              <p className="text-gray-600">
                Our shop will be ready in a few weeks. 
                We're putting the finishing touches on everything.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Bell className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Get Notified</h3>
              <p className="text-gray-600">
                Be the first to know when we launch. 
                Sign up for early access and exclusive offers.
              </p>
            </div>
          </div>
          
          {/* Email Signup */}
          <div className="max-w-md mx-auto">
            <div className="flex gap-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button className="px-8 py-4 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transition duration-300 shadow-lg hover:shadow-xl">
                Notify Me
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShopComingSoon;