'use client'
import Link from 'next/link';
import { FiMenu, FiX, FiPhone, FiShoppingCart, FiUser, FiSearch } from 'react-icons/fi';
import { FaTemperatureLow, FaWater, FaFan, FaTools } from 'react-icons/fa';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100); 
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? ' bg-white/10 backdrop-blur-md' : ''}`}>
      {/* Top Bar - No background color initially, only on scroll */}
      <div className={`transition-all duration-300 `}>
        <div className="container mx-auto px-2 sm:px-4 md:px-8">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="flex items-center justify-center w-10 h-10 bg-primary-800 rounded-lg group-hover:rotate-12 transition-transform duration-300 shadow-md">
                <FaTemperatureLow className="text-white text-xl" />
              </div>
              <span className="text-xl font-bold text-primary-800 tracking-tight">
                <span className="block text-sm font-light">RCC</span>
                <span className="block leading-4">COOLING</span>
              </span>
            </Link>

            {/* Elegant Search Bar */}
            <div className="hidden md:block flex-1 max-w-xl mx-8 transform hover:scale-[1.02] transition-transform duration-200">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search ACs, parts, services..."
                  className="w-full text-sm pl-5 pr-12 py-2.5 bg-white/90 text-gray-800 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-600/30 shadow-sm backdrop-blur-sm border border-gray-200"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <FiSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-primary-700" />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button className="p-2 text-primary-800 hover:text-primary-600 transition-all hover:scale-110">
                <FiUser className="text-xl" />
              </button>
              
              <button className="p-2 relative hover:scale-110 transition-transform">
                <FiShoppingCart className="text-xl text-primary-800" />
                <span className="absolute -top-1 -right-1 bg-primary-800 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-sm">3</span>
              </button>
              
              <Link 
                href="/contact" 
                className="hidden sm:flex items-center gap-2 bg-primary-800 hover:bg-primary-700 text-white px-4 py-2 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <FiPhone className="text-white" />
                <span className="font-medium">Contact</span>
              </Link>
              
              <button 
                onClick={toggleMenu}
                className="md:hidden p-2 text-primary-800 rounded-lg hover:bg-primary-50/30 transition-all"
              >
                {isOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className={`transition-colors duration-300`}>
        <div className="container mx-auto px-4 ">
          <div className="hidden md:flex items-center justify-center space-x-1 py-2">
            <div className="relative group">
              <button className="flex items-center gap-1 px-5 py-2.5 text-sm font-medium text-gray-700 hover:text-primary-800 transition-all rounded-lg hover:bg-primary-50/50 group-hover:shadow-xs">
                Products
                <span className="ml-1 transition-transform duration-200 group-hover:rotate-180">▼</span>
              </button>
              <div className="absolute left-1/2 transform -translate-x-1/2 mt-1 w-64 bg-white rounded-xl shadow-2xl p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 border border-gray-100/50">
                <Link 
                  href="/products/air-conditioners" 
                  className="flex items-center gap-4 p-3 hover:bg-primary-50/30 rounded-lg transition-all text-gray-700 hover:text-primary-800 text-sm border-b border-gray-100/30 last:border-0"
                >
                  <FaTemperatureLow className="text-primary-600 text-lg flex-shrink-0" />
                  <div>
                    <div className="font-medium">Air Conditioners</div>
                    <div className="text-xs text-gray-500 mt-0.5">Energy efficient cooling</div>
                  </div>
                </Link>
                <Link 
                  href="/products/water-coolers" 
                  className="flex items-center gap-4 p-3 hover:bg-primary-50/30 rounded-lg transition-all text-gray-700 hover:text-primary-800 text-sm border-b border-gray-100/30 last:border-0"
                >
                  <FaWater className="text-primary-600 text-lg flex-shrink-0" />
                  <div>
                    <div className="font-medium">Water Coolers</div>
                    <div className="text-xs text-gray-500 mt-0.5">Pure chilled water</div>
                  </div>
                </Link>
                <Link 
                  href="/products/fans" 
                  className="flex items-center gap-4 p-3 hover:bg-primary-50/30 rounded-lg transition-all text-gray-700 hover:text-primary-800 text-sm border-b border-gray-100/30 last:border-0"
                >
                  <FaFan className="text-primary-600 text-lg flex-shrink-0" />
                  <div>
                    <div className="font-medium">Ventilation</div>
                    <div className="text-xs text-gray-500 mt-0.5">Advanced airflow</div>
                  </div>
                </Link>
              </div>
            </div>

            {['Services', 'Commercial', 'About', 'Blog'].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="px-5 py-2.5 text-sm font-medium text-gray-700 hover:text-primary-800 transition-all rounded-lg hover:bg-primary-50/50 hover:shadow-xs"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg animate-fadeIn shadow-xl">
          <div className="container mx-auto px-4 py-4">
            {/* Mobile Search */}
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Search ACs, parts, services..."
                className="w-full text-sm pl-5 pr-12 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-600/30 shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <FiSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
            </div>

            <div className="flex flex-col gap-1">
              {[
                { icon: <FaTemperatureLow className="text-primary-600 text-xl" />, text: "All Products" },
                { icon: <FaTools className="text-primary-600 text-xl" />, text: "Services" },
                { icon: <FaTools className="text-primary-600 text-xl" />, text: "Commercial" },
                { icon: <FiUser className="text-primary-600 text-xl" />, text: "About Us" },
              ].map((item, index) => (
                <Link 
                  key={index}
                  href={`/${item.text.toLowerCase().replace(' ', '-')}`}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-4 p-4 hover:bg-primary-50/30 rounded-xl transition-all font-medium text-gray-800 border-b border-gray-100/30 last:border-0"
                >
                  <span className="flex items-center justify-center w-8 h-8 bg-primary-100 rounded-lg">
                    {item.icon}
                  </span>
                  <span>{item.text}</span>
                </Link>
              ))}

              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100/30">
                <button className="flex-1 flex items-center justify-center gap-2 bg-primary-800 hover:bg-primary-700 text-white px-4 py-3 rounded-xl transition-all shadow-md hover:shadow-lg">
                  <FiUser />
                  <span>Login</span>
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 border-2 border-primary-800 text-primary-800 hover:bg-primary-50/30 px-4 py-3 rounded-xl transition-all">
                  <FiShoppingCart />
                  <span>Cart (3)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}