
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="pb-24">
      <section className="bg-pastel-bg py-24 px-6 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <span className="text-gold font-bold tracking-[0.3em] uppercase text-sm mb-6 block">Our Legacy</span>
          <h1 className="text-5xl md:text-7xl serif font-bold mb-8">The Story of <br /> Bhawna Boutique</h1>
          <p className="text-xl text-gray-600 font-light leading-relaxed mb-12">
            Started with a single sewing machine and a passion for Indian textiles, 
            Bhawna Boutique has grown into Ludhiana's most trusted name for personalized ladies' tailoring.
          </p>
          <div className="w-24 h-1 bg-gold mx-auto"></div>
        </div>
        {/* Abstract shapes */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-pastel-accent rounded-full -translate-x-1/2 -translate-y-1/2 opacity-50 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FDF2F2] rounded-full translate-x-1/3 translate-y-1/3 opacity-50 blur-3xl"></div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative z-10">
              <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1000" alt="Boutique Atmosphere" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold rounded-[3rem] -z-10"></div>
          </div>
          
          <div>
            <h2 className="text-4xl serif font-bold mb-8">Craftsmanship and <br /> Attention to Detail</h2>
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              We believe that the beauty of a dress lies in the perfection of its seams. Our master tailors combine traditional hand-embroidery techniques with modern silhouette construction.
            </p>
            <p className="text-gray-600 mb-10 text-lg leading-relaxed">
              Every garment at Bhawna Boutique undergoes a 3-step quality check for fitting, finishing, and detailing before it reaches you. This commitment to quality has earned us thousands of loyal clients across Punjab and beyond.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <span className="text-4xl font-bold text-gold serif block mb-2">15k+</span>
                <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">Dresses Stitched</span>
              </div>
              <div>
                <span className="text-4xl font-bold text-gold serif block mb-2">12+</span>
                <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">Expert Tailors</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl serif font-bold mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="w-16 h-16 bg-pastel-accent rounded-2xl flex items-center justify-center text-gold mx-auto mb-6 shadow-sm">
                <span className="text-2xl font-bold">01</span>
              </div>
              <h4 className="text-xl font-bold mb-4">Precision</h4>
              <p className="text-gray-500 text-sm">We take over 20 unique measurements to ensure the fit is exactly tailored to your body type.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-pastel-accent rounded-2xl flex items-center justify-center text-gold mx-auto mb-6 shadow-sm">
                <span className="text-2xl font-bold">02</span>
              </div>
              <h4 className="text-xl font-bold mb-4">Punctuality</h4>
              <p className="text-gray-500 text-sm">Your time is valuable. We pride ourselves on meeting every single delivery deadline we promise.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-pastel-accent rounded-2xl flex items-center justify-center text-gold mx-auto mb-6 shadow-sm">
                <span className="text-2xl font-bold">03</span>
              </div>
              <h4 className="text-xl font-bold mb-4">Personalized</h4>
              <p className="text-gray-500 text-sm">No two women are the same. We offer bespoke style consultations for every custom stitching order.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
