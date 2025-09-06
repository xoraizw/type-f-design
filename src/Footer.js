import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ArrowRight, MousePointer, Star, ChevronRight, Send, Facebook, Twitter, Instagram, Quote  } from 'lucide-react';
import { Link } from 'react-router-dom';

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
export default Footer
