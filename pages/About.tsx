
import React from 'react';
import { COMPANY_NAME } from '../constants';
import { Quote, Globe2, Building2, Users2 } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="w-full bg-white pb-24">
      {/* Hero Header */}
      <section className="bg-slate-50 py-24 mb-24 border-b">
        <div className="max-width-container mx-auto px-6 lg:px-12 text-center">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Our Legacy, Your Future</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Founded on the principles of trust and technological excellence, {COMPANY_NAME} is redefining enterprise IT consulting in India and beyond.
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="max-width-container mx-auto px-6 lg:px-12 mb-32">
        <div className="max-w-4xl mx-auto bg-blue-900 p-12 lg:p-16 rounded-[4rem] text-white shadow-2xl relative overflow-hidden group">
          <Quote size={80} className="absolute top-8 right-8 text-blue-800 opacity-30 group-hover:scale-110 transition-transform duration-700" />
          <h2 className="text-3xl font-bold mb-8 relative z-10">Company Vision</h2>
          <p className="text-xl leading-relaxed text-blue-100 relative z-10">
            To be the most trusted global technology partner that enables businesses to thrive in the digital age through innovation, integrity, and robust governance. We aspire to bridge the gap between complex technological evolution and sustainable business growth, expanding our footprint from India to every major enterprise hub worldwide.
          </p>
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-8 relative z-10 border-t border-blue-800 pt-12">
            <div className="text-center">
              <Globe2 className="mx-auto mb-2 text-blue-400" />
              <div className="text-xs uppercase font-bold tracking-widest text-blue-300">Global Focus</div>
            </div>
            <div className="text-center">
              <Building2 className="mx-auto mb-2 text-blue-400" />
              <div className="text-xs uppercase font-bold tracking-widest text-blue-300">Enterprise Ready</div>
            </div>
            <div className="text-center">
              <Users2 className="mx-auto mb-2 text-blue-400" />
              <div className="text-xs uppercase font-bold tracking-widest text-blue-300">Collaborative</div>
            </div>
            <div className="text-center">
              <Quote className="mx-auto mb-2 text-blue-400" />
              <div className="text-xs uppercase font-bold tracking-widest text-blue-300">Vision Driven</div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="max-width-container mx-auto px-6 lg:px-12 space-y-32">
        {/* MD */}
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-6 order-2 lg:order-1">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest">Leadership Vision</h2>
            <h3 className="text-4xl font-extrabold text-slate-900">Managing Director</h3>
            <div className="h-1 w-20 bg-blue-600"></div>
            <p className="text-lg text-slate-600 leading-relaxed italic border-l-4 border-slate-100 pl-6">
              "True innovation is not just about building new things, but about creating systems that empower people. My vision for {COMPANY_NAME} is to establish a culture of relentless excellence where every solution we deliver is a testament to our commitment to client success."
            </p>
            <p className="text-slate-500">
              Leading with a growth mindset, our MD focuses on fostering strategic partnerships that go beyond transactional services, ensuring long-term value creation.
            </p>
          </div>
          <div className="lg:w-1/2 order-1 lg:order-2">
            <div className="relative group">
              <div className="absolute -inset-4 bg-blue-100 rounded-3xl group-hover:rotate-2 transition-transform"></div>
              <img 
                src="https://picsum.photos/seed/md-portrait/600/800" 
                alt="Managing Director" 
                className="relative rounded-2xl shadow-xl w-full object-cover aspect-[4/5]"
              />
            </div>
          </div>
        </div>

        {/* Project Head */}
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="relative group">
              <div className="absolute -inset-4 bg-slate-100 rounded-3xl group-hover:-rotate-2 transition-transform"></div>
              <img 
                src="https://picsum.photos/seed/ph-portrait/600/800" 
                alt="Project Head" 
                className="relative rounded-2xl shadow-xl w-full object-cover aspect-[4/5]"
              />
            </div>
          </div>
          <div className="lg:w-1/2 space-y-6">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest">Execution Excellence</h2>
            <h3 className="text-4xl font-extrabold text-slate-900">Project Head</h3>
            <div className="h-1 w-20 bg-blue-600"></div>
            <p className="text-lg text-slate-600 leading-relaxed italic border-l-4 border-slate-100 pl-6">
              "Delivery is where our promises meet reality. My focus is on ensuring that every project, whether for a local MSME or a global enterprise in the UK, is executed with absolute precision, quality, and technical integrity."
            </p>
            <p className="text-slate-500">
              With a background in enterprise software lifecycle management, our Project Head oversees end-to-end execution, maintaining the highest standards of delivery and operational excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Life at Jorwin */}
      <section className="max-width-container mx-auto px-6 lg:px-12 mt-32">
        <h2 className="text-4xl font-bold text-center mb-16">Life at Jorwin</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Team Culture", seed: "team-work" },
            { title: "Festivals & Celebrations", seed: "festive" },
            { title: "Collaborative Workspace", seed: "office-modern" },
            { title: "Training Sessions", seed: "training" },
            { title: "Client Summits", seed: "conference" },
            { title: "Tech Innovation Labs", seed: "lab" }
          ].map((item, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-2xl shadow-lg h-72">
              <img 
                src={`https://picsum.photos/seed/${item.seed}/800/600`} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <h4 className="text-white font-bold text-lg">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
