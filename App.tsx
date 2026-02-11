
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, Ruler, MapPin, Instagram, Facebook, ChevronRight, User, Settings, ShoppingBag, Plus, Trash2 } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import AdminDashboard from './pages/AdminDashboard';
import Chatbot from './components/Chatbot';

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-[#FFF9F5] text-gray-800 selection:bg-[#F8E1E1] selection:text-gray-900">
        <Header />
        
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>

        <Footer />
        <Chatbot />
        
        {/* Persistent Floating WhatsApp */}
        <a 
          href="https://wa.me/9682524865" 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
          title="WhatsApp Us"
        >
          <MessageCircle size={32} />
        </a>
      </div>
    </Router>
  );
};

export default App;
