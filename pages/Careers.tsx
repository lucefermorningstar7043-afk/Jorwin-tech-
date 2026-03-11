
import React, { useState } from 'react';
import { Briefcase, MapPin, Search, GraduationCap, Globe, CheckCircle } from 'lucide-react';
import { COMPANY_NAME, JOB_OPENINGS } from '../constants';

export const Careers: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-slate-50 py-24">
      <div className="max-width-container mx-auto px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl font-bold text-blue-900 mb-6 tracking-tight">Build the Future with Us</h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Join a team of visionaries and innovators. At {COMPANY_NAME}, we offer more than just a job — we offer a career trajectory filled with global exposure and technical excellence.
          </p>
        </div>

        {/* Perks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
            <GraduationCap size={40} className="mx-auto text-blue-600 mb-4" />
            <h3 className="font-bold text-lg mb-2">Learning Culture</h3>
            <p className="text-sm text-slate-500">Continuous upskilling programs and mentorship from industry veterans.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
            <Globe size={40} className="mx-auto text-blue-600 mb-4" />
            <h3 className="font-bold text-lg mb-2">Global Exposure</h3>
            <p className="text-sm text-slate-500">Collaborate on large-scale enterprise projects for clients in USA, UK & Russia.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
            <Briefcase size={40} className="mx-auto text-blue-600 mb-4" />
            <h3 className="font-bold text-lg mb-2">Impactful Work</h3>
            <p className="text-sm text-slate-500">Deliver critical IT solutions that drive real-world digital transformation.</p>
          </div>
        </div>

        {/* Job Listings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2 mb-8">
              <Search className="text-blue-600" /> Current Openings
            </h2>
            {JOB_OPENINGS.map((job) => (
              <div 
                key={job.id} 
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-400 hover:shadow-lg transition-all animate-fade-in-up"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{job.title}</h3>
                    <div className="flex items-center gap-3 text-slate-400 text-xs font-semibold uppercase mt-1">
                      <span className="text-blue-600">{job.department}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><MapPin size={12} /> Ahmedabad, India</span>
                    </div>
                  </div>
                  <button className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-600 hover:text-white transition-colors">
                    View Details
                  </button>
                </div>
                <div className="space-y-2 mt-6">
                  {job.description.map((point, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
                      <p>{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Application Form */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 sticky top-24">
              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle size={60} className="mx-auto text-green-500 mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Application Sent!</h3>
                  <p className="text-slate-500 text-sm">Our HR team will review your profile and get back to you shortly.</p>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Quick Application</h3>
                  <p className="text-sm text-slate-500 mb-8">Ready to grow with us? Apply now.</p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input required type="text" placeholder="Full Name" className="w-full border-slate-200 rounded-lg p-3 text-sm focus:ring-blue-500" />
                    <input required type="email" placeholder="Email Address" className="w-full border-slate-200 rounded-lg p-3 text-sm focus:ring-blue-500" />
                    <input required type="tel" placeholder="Phone Number" className="w-full border-slate-200 rounded-lg p-3 text-sm focus:ring-blue-500" />
                    <select className="w-full border-slate-200 rounded-lg p-3 text-sm focus:ring-blue-500">
                      <option>Applying for...</option>
                      {JOB_OPENINGS.map(j => <option key={j.id}>{j.title}</option>)}
                      <option>Other Positions</option>
                    </select>
                    <input required type="text" placeholder="Years of Experience" className="w-full border-slate-200 rounded-lg p-3 text-sm focus:ring-blue-500" />
                    <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 text-center text-xs text-slate-400 hover:border-blue-400 transition-colors cursor-pointer">
                      <p>Upload Resume (PDF/DOC)</p>
                      <p className="mt-1 font-bold">Browse Files</p>
                    </div>
                    <button className="w-full bg-blue-700 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-800 transition-colors mt-4">
                      Submit Application
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
