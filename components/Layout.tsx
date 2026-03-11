
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, ChevronRight, Send, Smartphone, Bot } from 'lucide-react';
import { COMPANY_NAME, CONTACT_PHONE, CONTACT_EMAIL, ADDRESS, FINAL_CLIENT_ATTRACTIVE_LINE } from '../constants';
import { Page } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  onPageChange: (page: Page) => void;
  onConsultClick: () => void;
}

const Navbar: React.FC<{ 
  currentPage: Page; 
  onPageChange: (page: Page) => void; 
  onConsultClick: () => void;
}> = ({ currentPage, onPageChange, onConsultClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', value: Page.Home },
    { label: 'Services', value: Page.Services },
    { label: 'About Us', value: Page.About },
    { label: 'Careers', value: Page.Careers },
    { label: 'Contact', value: Page.Contact },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="max-width-container mx-auto px-6 lg:px-12 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => onPageChange(Page.Home)}
        >
          <div className="w-10 h-10 bg-blue-700 flex items-center justify-center rounded">
            <span className="text-white font-bold text-xl">J</span>
          </div>
          <span className={`font-bold text-lg hidden sm:block ${scrolled ? 'text-blue-900' : 'text-blue-900'}`}>
            Jorwin Tech
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => onPageChange(item.value)}
              className={`text-sm font-semibold hover:text-blue-600 transition-colors ${currentPage === item.value ? 'text-blue-600' : 'text-slate-700'}`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={onConsultClick}
            className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded font-semibold text-sm transition-all"
          >
            Consult Now
          </button>
        </div>

        {/* Mobile Nav Toggle */}
        <button className="lg:hidden text-blue-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t p-6 flex flex-col gap-4 animate-fade-in">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => { onPageChange(item.value); setIsMenuOpen(false); }}
              className={`text-left text-lg font-medium py-2 ${currentPage === item.value ? 'text-blue-600' : 'text-slate-800'}`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => { onConsultClick(); setIsMenuOpen(false); }}
            className="bg-blue-700 text-white py-3 rounded-lg font-bold mt-2"
          >
            Consult Now
          </button>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC<{ onPageChange: (page: Page) => void }> = ({ onPageChange }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-width-container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1 lg:col-span-1">
            <h3 className="text-white font-bold text-xl mb-6">Jorwin Tech Solution</h3>
            <p className="text-sm leading-relaxed mb-6">
              Empowering global enterprises through cutting-edge technology and digital transformation.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                <span className="text-xs font-bold">In</span>
              </div>
              <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                <span className="text-xs font-bold">X</span>
              </div>
              <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                <span className="text-xs font-bold">fb</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Capabilities</h4>
            <ul className="space-y-3 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => onPageChange(Page.Services)}>Enterprise Solutions</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => onPageChange(Page.Services)}>Data Analytics</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => onPageChange(Page.Services)}>Process Automation</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => onPageChange(Page.Services)}>IT Consulting</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-3 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => onPageChange(Page.About)}>About Us</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => onPageChange(Page.Careers)}>Careers</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => onPageChange(Page.Privacy)}>Privacy Policy</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => onPageChange(Page.Terms)}>Terms & Conditions</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => onPageChange(Page.Cookie)}>Cookie Policy</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-xs mb-4">Stay updated with our latest technology insights.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Email Address"
                className="bg-slate-800 border-none rounded-l px-4 py-2 text-sm w-full focus:ring-1 focus:ring-blue-500"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-r text-sm font-bold transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2025 Jorwin Tech Solution Pvt. Ltd. All Rights Reserved.</p>
          <p>8th Floor, Maple Trade Center, Ahmedabad, India</p>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<LayoutProps> = ({ children, currentPage, onPageChange, onConsultClick }) => {
  return (
    <div className="min-h-screen flex flex-col w-screen overflow-x-hidden">
      <Navbar 
        currentPage={currentPage} 
        onPageChange={onPageChange} 
        onConsultClick={onConsultClick} 
      />
      <main className="flex-grow pt-16">
        {children}
      </main>
      <div className="bg-slate-50 py-12 border-y">
        <div className="max-width-container mx-auto px-6 text-center italic text-slate-600 font-medium text-lg leading-relaxed">
          "{FINAL_CLIENT_ATTRACTIVE_LINE}"
        </div>
      </div>
      <Footer onPageChange={onPageChange} />
      
      {/* WhatsApp Floating Button (Right) */}
      <a 
        href="https://wa.me/916359660609" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
        title="Chat on WhatsApp"
      >
        <Smartphone size={28} />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap ml-0 group-hover:ml-2 font-bold">
          WhatsApp Us
        </span>
      </a>
    </div>
  );
};
