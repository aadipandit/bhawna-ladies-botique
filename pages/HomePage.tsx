
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Star, Check, Award, Ruler, Scissors } from 'lucide-react';
import { SERVICES, GALLERY_DESIGNS } from '../constants';

const HomePage: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?q=80&w=2000" 
            alt="Designer Fashion" 
            className="w-full h-full object-cover brightness-75 scale-105 animate-[pulse_8s_ease-in-out_infinite]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-white">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gold/80 text-xs font-bold uppercase tracking-[0.2em] mb-6 animate-bounce">Premium Tailoring</span>
          <h1 className="text-5xl md:text-8xl serif font-bold mb-6 leading-tight max-w-3xl">
            Where Style Meets <br /> <span className="text-gold">Perfect Stitching</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mb-10 text-gray-100 font-light leading-relaxed">
            Experience the luxury of custom-fitted ethnic wear. From bridal masterpieces to daily designer suits, we bring your fashion dreams to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/contact" className="bg-gold text-white px-10 py-4 rounded-full text-lg font-bold shadow-2xl hover:scale-105 transition-all text-center">
              Book Appointment
            </Link>
            <Link to="/services" className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-gray-900 transition-all text-center">
              View Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl serif font-bold mb-4">Our Specialty</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Mastering the art of traditional and modern ethnic wear with a focus on Ludhiana's rich fashion heritage.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="group cursor-pointer">
                <div className="relative h-[400px] overflow-hidden rounded-2xl mb-4 shadow-lg">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-white font-bold text-xl serif mb-1">{service.title}</p>
                    <p className="text-gold text-sm font-semibold">Starts from ₹{service.startingPrice}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 pastel-bg relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-gold font-bold tracking-widest uppercase text-sm mb-4 block">Craftsmanship</span>
            <h2 className="text-4xl md:text-5xl serif font-bold mb-8">Why Bhawna Boutique?</h2>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center text-gold shadow-md">
                  <Ruler />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Perfect Fitting Guarantee</h4>
                  <p className="text-gray-600">Our measurements are meticulous. If it doesn't fit like a second skin, we'll alter it for free.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center text-gold shadow-md">
                  <Award />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">15+ Years of Expertise</h4>
                  <p className="text-gray-600">Our master tailors have decades of experience stitching premium Indian ethnic fabrics.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center text-gold shadow-md">
                  <Scissors />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Designer Guidance</h4>
                  <p className="text-gray-600">Need help with necklines or embroidery patterns? Our in-house stylists are here to guide you.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/5] bg-gray-200 rounded-3xl overflow-hidden shadow-2xl rotate-3">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000" alt="Boutique Experience" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white p-6 rounded-2xl shadow-xl -rotate-6 hidden md:block">
              <div className="flex items-center gap-1 text-gold mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-sm font-medium italic text-gray-700">"The best fit I've ever had for my bridal lehenga!"</p>
              <p className="text-xs mt-2 font-bold uppercase text-gray-400">- Gurpreet K.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl serif font-bold mb-16">Words from our Happy Clients</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: "Priya Sharma", role: "Regular Customer", text: "I have been coming here for 5 years. Their blouse stitching is just perfect every single time. Best tailor in Ludhiana!" },
              { name: "Simran Kaur", role: "Bride", text: "They made my wedding lehenga exactly how I imagined. The attention to detail in the embroidery and the fit was amazing." },
              { name: "Anita Mehra", role: "Designer", text: "As a fashion enthusiast, I'm very picky about finishing. Bhawna Boutique exceeds expectations with their professional work." }
            ].map((t, idx) => (
              <div key={idx} className="p-10 rounded-3xl bg-[#FFF9F5] border border-[#F8E1E1] text-left hover:shadow-xl transition-shadow group">
                <div className="flex text-gold mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 italic mb-8 leading-relaxed">"{t.text}"</p>
                <div>
                  <h5 className="font-bold text-gray-900">{t.name}</h5>
                  <span className="text-xs uppercase tracking-widest text-gold">{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gold py-20 px-6 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl serif font-bold mb-6">Ready to Look Stunning?</h2>
          <p className="text-xl mb-10 text-white/90">Book your personal fitting session at our Ludhiana boutique today.</p>
          <Link to="/contact" className="inline-block bg-white text-gold px-12 py-5 rounded-full text-xl font-bold shadow-xl hover:scale-105 transition-all">
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
