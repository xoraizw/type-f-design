import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ArrowRight, MousePointer, Star, ChevronRight, Send, Facebook, Twitter, Instagram, Quote  } from 'lucide-react';
import { Link } from 'react-router-dom';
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
export default AboutMe  