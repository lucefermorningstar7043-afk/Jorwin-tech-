
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Headphones, CheckCircle } from 'lucide-react';
import { COMPANY_NAME, CONTACT_PHONE, CONTACT_EMAIL, ADDRESS } from '../constants';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-white">
      {/* Contact Header */}
      <section className="bg-blue-900 py-24 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-48 bg-blue-800/30 rounded-full blur-3xl -mr-24 -mt-24"></div>
        <div className="max-width-container mx-auto px-6 lg:px-12 relative z-10 text-center">
          <h1 className="text-5xl font-bold mb-6">Let's Discuss Your Digital Agenda</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Our teams are responsive, efficient, and ready to provide enterprise-grade support.
          </p>
        </div>
      </section>

      <section className="max-width-container mx-auto px-6 lg:px-12 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Info Side */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-700 flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs mb-1">Office Address</h4>
                    <p className="text-slate-600 leading-relaxed">{ADDRESS}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-700 flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs mb-1">Help Desk Number</h4>
                    <p className="text-slate-600 font-bold text-lg">{CONTACT_PHONE}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-700 flex-shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs mb-1">Official Email</h4>
                    <p className="text-slate-600">{CONTACT_EMAIL}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Support Box */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Headphones className="text-blue-600" />
                <h4 className="font-bold text-slate-900">24/7 Support</h4>
                <p className="text-xs text-slate-500">Critical incidents handling for global enterprise clients.</p>
              </div>
              <div className="space-y-2">
                <MessageSquare className="text-blue-600" />
                <h4 className="font-bold text-slate-900">Live Consultation</h4>
                <p className="text-xs text-slate-500">Direct access to our senior architects for strategy sessions.</p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-3xl overflow-hidden border border-slate-200 h-80 relative group shadow-lg">
              <img 
                src="https://picsum.photos/seed/map-location/1000/600" 
                alt="Map Location" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-all"></div>
              <div className="absolute bottom-6 left-6 right-6 bg-white p-4 rounded-xl shadow-2xl flex items-center justify-between border">
                <div className="flex items-center gap-3">
                  <MapPin className="text-red-500" />
                  <span className="text-sm font-bold">Jorwin Tech Solution</span>
                </div>
                <button className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg font-bold">Open Maps</button>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white p-10 lg:p-16 rounded-[3rem] shadow-2xl border border-slate-100 relative">
            {submitted ? (
              <div className="text-center py-24">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Message Sent</h2>
                <p className="text-slate-600 mb-8">
                  Thank you for your inquiry. Our team will review your business requirements and contact you shortly.
                </p>
                <button onClick={() => setSubmitted(false)} className="text-blue-600 font-bold hover:underline">Send another message</button>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-bold text-blue-900 mb-2">Request Consultation</h2>
                <p className="text-slate-500 mb-10">We usually respond within 2 corporate hours.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Full Name</label>
                      <input required type="text" className="w-full border-slate-200 rounded-xl p-4 text-sm focus:ring-blue-500" placeholder="e.g. Robert Smith" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Mobile Number</label>
                      <input required type="tel" className="w-full border-slate-200 rounded-xl p-4 text-sm focus:ring-blue-500" placeholder="+1 (000) 000-0000" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Email Address</label>
                    <input required type="email" className="w-full border-slate-200 rounded-xl p-4 text-sm focus:ring-blue-500" placeholder="corporate@domain.com" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Business Requirement</label>
                    <textarea required rows={4} className="w-full border-slate-200 rounded-xl p-4 text-sm focus:ring-blue-500" placeholder="Briefly describe your requirements..."></textarea>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Approx Budget</label>
                    <select className="w-full border-slate-200 rounded-xl p-4 text-sm focus:ring-blue-500">
                      <option>Discovery Phase Only</option>
                      <option>$10k - $50k</option>
                      <option>$50k - $100k</option>
                      <option>$100k+</option>
                    </select>
                  </div>
                  <button type="submit" className="w-full bg-blue-700 hover:bg-blue-800 text-white py-5 rounded-2xl font-bold text-xl transition-all shadow-xl hover:-translate-y-1">
                    Book Consultation
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Final Line Footer Above */}
      <section className="bg-slate-50 py-16 border-t text-center">
        <p className="text-xl font-medium text-slate-600 italic max-w-4xl mx-auto px-6">
          "Expertise in automation via SMTP/SendGrid, Twilio, and Exotel IVR systems ensure that {COMPANY_NAME} is always connected with your enterprise needs."
        </p>
      </section>
    </div>
  );
};
