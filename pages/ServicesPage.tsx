
import React, { useState } from 'react';
import { SERVICES, BOUTIQUE_INFO } from '../constants';
// Added X to the lucide-react imports to fix the "Cannot find name 'X'" error
import { MessageCircle, Ruler, Info, Camera, X } from 'lucide-react';
import MeasurementGuide from '../components/MeasurementGuide';

const ServicesPage: React.FC = () => {
  const [showGuide, setShowGuide] = useState(false);

  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="bg-pastel-accent py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl serif font-bold mb-4">Our Tailoring Services</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">Crafting perfection one stitch at a time. From bridal dreams to daily elegance.</p>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {SERVICES.map((s) => (
            <div key={s.id} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col md:flex-row group">
              <div className="md:w-2/5 relative overflow-hidden">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="md:w-3/5 p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl serif font-bold mb-3">{s.title}</h3>
                  <p className="text-gray-600 mb-6">{s.description}</p>
                  <p className="text-gold font-bold text-lg mb-8">Starting from ₹{s.startingPrice}</p>
                </div>
                <a 
                  href={`https://wa.me/${BOUTIQUE_INFO.whatsapp}?text=Hi, I'm interested in ${s.title} service.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all"
                >
                  <MessageCircle size={20} />
                  Order on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Measurement Banner */}
      <section className="max-w-7xl mx-auto px-6 mt-24">
        <div className="bg-[#1A1A1A] rounded-[3rem] p-12 text-white relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl serif font-bold mb-6">Can't Visit? No Problem!</h2>
              <p className="text-gray-300 text-lg mb-8">Use our AI-assisted measurement guide to take accurate measurements from home. We ship perfectly tailored clothes across India.</p>
              <button 
                onClick={() => setShowGuide(true)}
                className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gold hover:text-white transition-all"
              >
                <Ruler size={22} />
                Open Measurement Guide
              </button>
            </div>
            <div className="hidden lg:block relative">
              <div className="bg-white/5 rounded-2xl p-4 backdrop-blur-md border border-white/10">
                <img src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800" alt="Tailoring Tools" className="rounded-xl grayscale" />
              </div>
            </div>
          </div>
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-gold rounded-full opacity-20 blur-3xl"></div>
        </div>
      </section>

      {/* Measurement Modal */}
      {showGuide && (
        <div className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-4xl h-[90vh] rounded-3xl overflow-y-auto relative p-8">
            <button 
              onClick={() => setShowGuide(false)}
              className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full"
            >
              <X size={24} />
            </button>
            <MeasurementGuide onComplete={() => setShowGuide(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesPage;
