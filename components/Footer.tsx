
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Instagram, Facebook, Heart } from 'lucide-react';
import { BOUTIQUE_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FAF3F0] border-t border-[#F8E1E1] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-3xl serif font-bold text-gold mb-4">Bhawna Boutique</h3>
          <p className="text-gray-600 mb-6 max-w-sm leading-relaxed">
            Crafting elegance since 2010. We believe that every woman deserves a perfect fit and a style that speaks her heart. Ludhiana's destination for designer ethnic wear.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-white rounded-full shadow-sm text-gold hover:bg-gold hover:text-white transition-all"><Instagram size={20} /></a>
            <a href="#" className="p-2 bg-white rounded-full shadow-sm text-gold hover:bg-gold hover:text-white transition-all"><Facebook size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold text-gray-800 mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
          <ul className="space-y-3">
            <li><Link to="/about" className="text-gray-600 hover:text-gold transition-colors">Our Story</Link></li>
            <li><Link to="/services" className="text-gray-600 hover:text-gold transition-colors">Our Services</Link></li>
            <li><Link to="/gallery" className="text-gray-600 hover:text-gold transition-colors">Style Gallery</Link></li>
            <li><Link to="/contact" className="text-gray-600 hover:text-gold transition-colors">Book Fitting</Link></li>
            <li><Link to="/admin" className="text-gray-400 hover:text-gray-600 transition-colors text-xs">Admin Login</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold text-gray-800 mb-6 uppercase tracking-widest text-sm">Find Us</h4>
          <div className="space-y-4 text-gray-600">
            <div className="flex items-start space-x-3">
              <MapPin className="text-gold flex-shrink-0" size={20} />
              <span>{BOUTIQUE_INFO.address}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="text-gold flex-shrink-0" size={20} />
              <span>+91 {BOUTIQUE_INFO.whatsapp}</span>
            </div>
            <div className="text-sm italic mt-4">
              {BOUTIQUE_INFO.hours}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-200 text-center">
        <p className="text-sm text-gray-500 flex items-center justify-center">
          © {new Date().getFullYear()} Bhawna Boutique Ludhiana. Made with <Heart size={14} className="mx-1 text-red-400" /> for Indian Elegance.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
