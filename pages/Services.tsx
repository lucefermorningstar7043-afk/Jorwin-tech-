
import React from 'react';
import { Globe, Users, Briefcase, ArrowRight } from 'lucide-react';
import { SERVICES, COMPANY_NAME } from '../constants';

export const Services: React.FC = () => {
  return (
    <div className="w-full bg-slate-50 py-24">
      <div className="max-width-container mx-auto px-6 lg:px-12">
        <header className="mb-20">
          <div className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Our Capabilities</div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-blue-900 mb-6">Expertise Driven by Digital Vision</h1>
          <p className="text-xl text-slate-600 max-w-3xl">
            From complex software architecture to strategic IT consulting, {COMPANY_NAME} delivers a comprehensive suite of digital services designed for global scaling.
          </p>
        </header>

        <div className="space-y-12">
          {SERVICES.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-3xl p-8 lg:p-12 shadow-sm border border-slate-100 flex flex-col lg:flex-row gap-12 hover:shadow-xl transition-shadow group"
            >
              <div className="lg:w-1/3">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                  {service.icon}
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h2>
                <p className="text-slate-500 leading-relaxed mb-6">{service.desc}</p>
              </div>

              <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8 lg:border-l lg:pl-12">
                <div>
                  <h3 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-4">Business Benefits</h3>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600 text-sm">
                        <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] mt-0.5">✓</div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-4">Empowering Enterprises</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{service.how}</p>
                  <button className="mt-6 flex items-center gap-2 text-blue-700 font-bold text-sm hover:gap-3 transition-all">
                    Explore Details <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global Credibility */}
        <section className="mt-32 p-12 bg-blue-900 rounded-[3rem] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-24 bg-blue-800/20 rounded-full blur-3xl -mr-12 -mt-12"></div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold mb-6">Unmatched Global Credibility</h2>
              <p className="text-blue-100 leading-relaxed mb-8">
                Our portfolio spans diverse industries across the USA, UK, and Russia. With a team of enterprise-ready professionals, we bring global standards to every local execution.
              </p>
              <div className="flex flex-wrap gap-8">
                <div>
                  <div className="text-4xl font-extrabold text-blue-400">50+</div>
                  <div className="text-xs uppercase tracking-widest text-blue-300 font-bold mt-1">Global Deployments</div>
                </div>
                <div>
                  <div className="text-4xl font-extrabold text-blue-400">100%</div>
                  <div className="text-xs uppercase tracking-widest text-blue-300 font-bold mt-1">SLA Compliance</div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/3 bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
              <p className="text-lg italic mb-6">"Choose a partner that understands the scale of your ambition. We are ready to drive your digital agenda forward."</p>
              <div className="flex items-center gap-4">
                <Users className="text-blue-400" />
                <span className="font-bold">Team Jorwin</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
