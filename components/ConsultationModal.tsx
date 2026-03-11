
import React, { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';
import { COMPANY_NAME, CONTACT_PHONE } from '../constants';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate backend automation (SMTP/Twilio)
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl relative overflow-hidden animate-zoom-in">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors">
          <X size={24} />
        </button>

        {submitted ? (
          <div className="p-12 text-center">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Request Submitted Successfully</h2>
            <p className="text-slate-600 mb-8">
              Thank you for reaching out to {COMPANY_NAME}. Our expert team will review your requirements and contact you shortly.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg text-sm text-slate-500 mb-8">
              <p>Automated confirmation sent to your email.</p>
              <p>SMS Alert triggered to our helpdesk: {CONTACT_PHONE}</p>
            </div>
            <button 
              onClick={onClose}
              className="bg-blue-700 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-800 transition-colors"
            >
              Back to Website
            </button>
          </div>
        ) : (
          <div className="p-8 md:p-12">
            <h2 className="text-2xl font-bold text-blue-900 mb-2">Consult with Our Experts</h2>
            <p className="text-slate-500 mb-8">Tell us about your project requirements and budget.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Full Name</label>
                  <input required type="text" className="w-full border-slate-200 rounded-lg p-3 text-sm focus:ring-blue-500 focus:border-blue-500" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Phone Number</label>
                  <input required type="tel" className="w-full border-slate-200 rounded-lg p-3 text-sm focus:ring-blue-500 focus:border-blue-500" placeholder="+91 00000 00000" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Corporate Email</label>
                <input required type="email" className="w-full border-slate-200 rounded-lg p-3 text-sm focus:ring-blue-500 focus:border-blue-500" placeholder="john@company.com" />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Business Requirement</label>
                <textarea required rows={3} className="w-full border-slate-200 rounded-lg p-3 text-sm focus:ring-blue-500 focus:border-blue-500" placeholder="Briefly describe your project..."></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Approximate Budget</label>
                <select className="w-full border-slate-200 rounded-lg p-3 text-sm focus:ring-blue-500 focus:border-blue-500">
                  <option>Less than $10k</option>
                  <option>$10k - $50k</option>
                  <option>$50k - $100k</option>
                  <option>$100k+</option>
                </select>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-lg font-bold text-lg transition-all flex items-center justify-center gap-2"
              >
                {loading ? 'Processing...' : 'Submit Request'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
