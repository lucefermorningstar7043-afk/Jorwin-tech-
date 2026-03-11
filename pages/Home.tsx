
import React from 'react';
import { Shield, Target, Users, Globe, ArrowRight, CheckCircle2 } from 'lucide-react';
import { COMPANY_NAME, CONTACT_PHONE } from '../constants';

interface HomeProps {
  onConsultClick: () => void;
}

export const Home: React.FC<HomeProps> = ({ onConsultClick }) => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/tech-hero/1920/1080" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-30 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
        </div>

        <div className="max-width-container mx-auto px-6 lg:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-400 text-xs font-bold tracking-widest uppercase">
              <Globe size={14} /> Global Enterprise IT Partner
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1]">
              Accelerating <span className="text-blue-500">Digital</span> Transformation.
            </h1>
            <p className="text-xl text-slate-300 max-w-lg leading-relaxed">
              Empowering global leaders with future-ready digital foundations built on trust, precision, and visionary technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={onConsultClick}
                className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-lg font-bold text-lg transition-all flex items-center justify-center gap-2 group"
              >
                Consult Now <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="flex items-center gap-4 px-6 border border-slate-700 rounded-lg">
                <div className="text-slate-400 text-sm">Help Desk</div>
                <div className="text-white font-bold">{CONTACT_PHONE}</div>
              </div>
            </div>
          </div>
          <div className="hidden lg:block relative">
            <img 
              src="https://picsum.photos/seed/it-abstract/800/800" 
              alt="Digital Growth" 
              className="w-full rounded-2xl shadow-2xl border border-white/10 scale-95 hover:scale-100 transition-transform duration-700"
            />
          </div>
        </div>
      </section>

      {/* Corporate Overview */}
      <section className="py-24 bg-white">
        <div className="max-width-container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-blue-900 text-3xl font-bold tracking-tight sm:text-4xl">
                A Governance-First Approach to Global IT
              </h2>
              <div className="h-1 w-20 bg-blue-600"></div>
              <p className="text-lg text-slate-600 leading-relaxed italic border-l-4 border-blue-600 pl-6 py-2">
                "As a Private Limited Company, we operate with strong governance, structured processes, and a client-first approach. Our objective is to become a long-term technology partner, not just a service provider."
              </p>
              <p className="text-slate-500">
                At {COMPANY_NAME}, we help clients scale, innovate, and stay competitive through technology. By leveraging enterprise-grade methodologies, we ensure that your digital evolution is seamless, secure, and strategically aligned with your core business objectives.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl font-extrabold text-blue-900 mb-2">50+</div>
                <div className="text-sm text-slate-500 font-semibold uppercase tracking-wider">Completed Projects</div>
                <div className="text-xs text-blue-600 mt-2">USA, UK & Russia</div>
              </div>
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl font-extrabold text-blue-900 mb-2">10+</div>
                <div className="text-sm text-slate-500 font-semibold uppercase tracking-wider">Ongoing Missions</div>
                <div className="text-xs text-blue-600 mt-2">Enterprise Grade</div>
              </div>
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl font-extrabold text-blue-900 mb-2">15+</div>
                <div className="text-sm text-slate-500 font-semibold uppercase tracking-wider">Sr. Professionals</div>
                <div className="text-xs text-blue-600 mt-2">4+ Yrs Avg Experience</div>
              </div>
              <div className="bg-blue-900 p-8 rounded-2xl text-white shadow-xl flex items-center justify-center">
                <Shield size={48} className="text-blue-400 opacity-50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-24 bg-slate-50">
        <div className="max-width-container mx-auto px-6 lg:px-12 text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Premium Value Proposition</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Why the world's leading enterprises trust Jorwin Tech Solution for their most critical IT missions.</p>
        </div>
        <div className="max-width-container mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { 
              title: "Strategic Solutions", 
              icon: <Target className="w-10 h-10" />, 
              desc: "Result-oriented IT architecture designed to meet specific business KPIs." 
            },
            { 
              title: "Business Alignment", 
              icon: <Users className="w-10 h-10" />, 
              desc: "Deep understanding of the synergy between business goals and tech execution." 
            },
            { 
              title: "End-to-End Delivery", 
              icon: <CheckCircle2 className="w-10 h-10" />, 
              desc: "Single-point responsibility for design, development, deployment, and support." 
            },
            { 
              title: "Confidentiality", 
              icon: <Shield className="w-10 h-10" />, 
              desc: "High standards of professionalism and strict non-disclosure compliance." 
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-10 rounded-3xl border border-slate-200 hover:border-blue-300 transition-colors shadow-sm group">
              <div className="text-blue-600 mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
