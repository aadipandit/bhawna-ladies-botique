
import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { BOUTIQUE_INFO } from '../constants';

const ContactPage: React.FC = () => {
  return (
    <div className="pb-24">
      <section className="bg-[#FDF2F2] py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl serif font-bold mb-4">Visit Our Boutique</h1>
        <p className="text-gray-600">Experience personal styling and a perfect fit in the heart of Ludhiana.</p>
      </section>

      <section className="max-w-7xl mx-auto px-6 -mt-10">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          {/* Booking Form */}
          <div className="p-12">
            <h2 className="text-3xl serif font-bold mb-8">Book a Fitting</h2>
            <form className="space-y-6" onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you! We'll confirm your appointment on WhatsApp shortly.");
            }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-500 uppercase mb-2">Full Name</label>
                  <input type="text" required className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-500 uppercase mb-2">Phone Number</label>
                  <input type="tel" required className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-gold outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-500 uppercase mb-2">Preferred Service</label>
                <select className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-gold outline-none">
                  <option>Bridal Wear</option>
                  <option>Designer Suit Stitching</option>
                  <option>Blouse Stitching</option>
                  <option>Alterations</option>
                  <option>Others</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-500 uppercase mb-2">Preferred Date</label>
                  <input type="date" required className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-gold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-500 uppercase mb-2">Preferred Time</label>
                  <select className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-gold outline-none">
                    <option>10:00 AM - 12:00 PM</option>
                    <option>12:00 PM - 02:00 PM</option>
                    <option>04:00 PM - 06:00 PM</option>
                    <option>06:00 PM - 08:00 PM</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-500 uppercase mb-2">Optional Notes</label>
                <textarea rows={4} className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-gold outline-none" placeholder="e.g. Urgent stitching, reference image description..."></textarea>
              </div>
              <button type="submit" className="w-full bg-gold text-white py-5 rounded-2xl font-bold text-xl shadow-lg hover:bg-opacity-90 transition-all">
                Submit Appointment
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="bg-[#1A1A1A] text-white p-12 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl serif font-bold mb-8 text-gold">Get in Touch</h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-gold"><MapPin /></div>
                  <div>
                    <h4 className="font-bold text-lg">Our Location</h4>
                    <p className="text-gray-400">{BOUTIQUE_INFO.address}</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-gold"><Phone /></div>
                  <div>
                    <h4 className="font-bold text-lg">Call / WhatsApp</h4>
                    <p className="text-gray-400">+91 {BOUTIQUE_INFO.whatsapp}</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-gold"><Clock /></div>
                  <div>
                    <h4 className="font-bold text-lg">Business Hours</h4>
                    <p className="text-gray-400">{BOUTIQUE_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <p className="text-gray-500 text-sm mb-4">Direct Inquiry via WhatsApp</p>
              <a 
                href={`https://wa.me/${BOUTIQUE_INFO.whatsapp}`} 
                className="flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 rounded-xl font-bold text-lg w-full"
              >
                <MessageCircle />
                Chat with our Designer
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Map Embed */}
      <section className="max-w-7xl mx-auto px-6 mt-16">
        <div className="h-[400px] bg-gray-200 rounded-[3rem] overflow-hidden shadow-xl grayscale">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109503.22056230983!2d75.807185!3d30.900965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a837462345a7d%3A0x681102348ec607e0!2sLudhiana%2C%20Punjab!5e0!3m2!1sen!2sin!4v1715456345678!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
