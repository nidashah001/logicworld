// components/Footer.js

import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10 px-4 mt-auto relative z-20 shadow-inner">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gray-800 pt-8">
        {/* About Section */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-white">About us</h3>
          <p className="text-sm leading-relaxed">
          We write blogs with in-depth research and analysis on various topics like technology, design, science, and lifestyle Subscribe us for more..
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-white">Important Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-blue-400 transition-colors duration-300">Home</Link></li>
            <li><Link href="/about" className="hover:text-blue-400 transition-colors duration-300">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-blue-400 transition-colors duration-300">Contact Us</Link></li>
            <li><Link href="/blogs" className="hover:text-blue-400 transition-colors duration-300">Blogs</Link></li>
          </ul>
        </div>

        {/* Contact Info / Social */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-white">Contact us</h3>
          <p className="text-sm mb-2">Email: nidashahnida001@gmail.com</p>
          <p className="text-sm mb-4">use instagram for contact </p>
          <div className="flex space-x-4">
            {/* Placeholder for social media icons */}
            
            <a href="#" className="text-gray-500 hover:text-blue-400 transition-colors duration-300"><i className="fab fa-twitter text-lg"></i></a>
            <a href="https://ig.me/m/nidashah001" className="text-gray-500 hover:text-blue-400 transition-colors duration-300"><i className="fab fa-instagram text-lg"></i></a>
            <a href="#" className="text-gray-500 hover:text-blue-400 transition-colors duration-300"><i className="fab fa-whatsapp text-lg"></i></a>
          </div>
        </div>
      </div>
      <div className="text-center text-sm text-gray-500 mt-12 pt-8 border-t border-gray-800">
        &copy; {new Date().getFullYear()} Your Blog. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;