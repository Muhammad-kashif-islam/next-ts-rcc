'use client'
import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiChevronRight,
  FiArrowUp,
  FiSend
} from 'react-icons/fi';
import {
  FaTemperatureLow,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube
} from 'react-icons/fa';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const socialLinks = [
    { icon: <FaFacebook size={18} />, href: '#', label: 'Facebook' },
    { icon: <FaTwitter size={18} />, href: '#', label: 'Twitter' },
    { icon: <FaInstagram size={18} />, href: '#', label: 'Instagram' },
    { icon: <FaLinkedinIn size={18} />, href: '#', label: 'LinkedIn' },
    { icon: <FaYoutube size={18} />, href: '#', label: 'YouTube' }
  ];

  const contactInfo = [
    { icon: <FiPhone />, text: "+1 (800) 123-4567", href: "tel:+18001234567" },
    { icon: <FiMail />, text: "contact@rcccooling.com", href: "mailto:contact@rcccooling.com" },
    { icon: <FiMapPin />, text: "123 Cooling Ave, Frostville, CA 90210", href: "https://maps.google.com" }
  ];

  const footerLinks = {
    products: [
      "Air Conditioners",
      "Water Coolers",
      "Ventilation Systems",
      "Heat Pumps",
      "Parts & Accessories",
      "Smart Controls"
    ],
    services: [
      "Installation",
      "Maintenance",
      "Repairs",
      "Emergency Service",
      "Consultation",
      "Energy Audits"
    ],
    company: [
      "About Us",
      "Careers",
      "Testimonials",
      "Our Team",
      "Locations",
      "FAQ"
    ],
    legal: [
      "Privacy Policy",
      "Terms of Service",
      "Sitemap",
      "Accessibility"
    ]
  };

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      {/* Back to Top Button */}
      {scrolled && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 bg-primary hover:bg-primary/90 text-white p-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 cursor-pointer"
          aria-label="Back to top"
        >
          <FiArrowUp className="text-lg" />
        </button>
      )}

      <div className="container mx-auto px-2 sm:px-4 md:px-8 py-12 lg:py-16">
        {/* Main Content - 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-xl shadow-md">
                <FaTemperatureLow className="text-white text-2xl" />
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">
                <span className="block text-xs font-light text-gray-500">RCC</span>
                <span className="block leading-5">COOLING</span>
              </span>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed">
              Delivering premium cooling solutions since 1998. Our commitment to quality, innovation, and customer satisfaction makes us the trusted choice for residential and commercial cooling needs.
            </p>

            <div className="flex items-center space-x-3">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white shadow-sm border border-gray-200 hover:bg-primary hover:border-primary/80 hover:text-white transition-all duration-300"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info Column */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Contact Us</h3>
            <div className="space-y-4">
              {contactInfo.map((contact, index) => (
                <Link
                  key={index}
                  href={contact.href}
                  className="flex items-start space-x-3 text-gray-600 hover:text-primary transition-colors duration-200 group"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-primary group-hover:bg-primary/90 group-hover:text-white transition-all duration-300">
                    {contact.icon}
                  </div>
                  <span className="text-sm">{contact.text}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).slice(0, 2).map(([category, links]) => (
            <div key={category} className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </h3>
              <ul className="space-y-3">
                {links.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={`/${category}/${item.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-gray-600 hover:text-primary/80 transition-colors duration-200 flex items-center text-sm group"
                    >
                      <span className="w-6 h-6 mr-2 rounded-full border border-gray-200 flex items-center justify-center group-hover:border-primary/80 group-hover:bg-blue-50 transition-all duration-300">
                        <FiChevronRight className="text-primary/80 text-xs group-hover:translate-x-0.5 transition-transform duration-300" />
                      </span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">{item}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <div className="lg:col-span-2">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Stay Updated</h3>
              <p className="text-gray-600 text-sm">
                Subscribe to our newsletter for the latest cooling solutions, exclusive offers, and expert tips.
              </p>
            </div>
            <div>
              <form onSubmit={handleSubscribe} className="relative w-full">
                <div className="flex bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm  transition-all duration-200">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="flex-grow py-3 px-4 focus:outline-none text-sm w-full"
                    required
                  />
                  <button
                    type="submit"
                    className={`flex items-center justify-center gap-2 py-3 px-5 rounded-r-lg text-white font-medium text-sm whitespace-nowrap transition-all duration-300 ${
                      subscribed ? 'bg-green-500 hover:bg-green-600' : 'bg-primary/80 hover:bg-primary/90'
                    } cursor-pointer`}
                  >
                    {subscribed ? 'Subscribed!' : 'Subscribe'}
                    {!subscribed && <FiSend />}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              © {currentYear} <span className="font-medium text-gray-900">RCC Cooling</span>. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-500">
              {footerLinks.legal.map((item, index) => (
                <Link
                  key={index}
                  href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className="hover:text-primary/80 transition-colors duration-200"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

