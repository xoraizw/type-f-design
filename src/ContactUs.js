import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ArrowRight, MousePointer, Star, ChevronRight, Send, Facebook, Twitter, Instagram, Quote  } from 'lucide-react';
import { Link } from 'react-router-dom';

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
export default ContactUs