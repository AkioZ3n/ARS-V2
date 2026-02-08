import React from 'react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div className="mb-8 md:mb-0">
            <Logo />
            <p className="mt-4 text-sm text-slate-500 max-w-xs">
              Reliable. Precise. Globally Aligned.
            </p>
          </div>
          <div className="flex space-x-8">
            <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="text-sm text-slate-500 hover:text-accent transition-colors">Services</a>
            <a href="#about" onClick={(e) => handleNavClick(e, '#about')} className="text-sm text-slate-500 hover:text-accent transition-colors">About</a>
            <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="text-sm text-slate-500 hover:text-accent transition-colors">Contact</a>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-slate-100 pt-8">
           <span className="text-xs text-slate-400">&copy; {new Date().getFullYear()} Axion Remote Services. All rights reserved.</span>
           <div className="flex space-x-6 mt-4 md:mt-0">
             <a href="#" className="text-xs text-slate-400 hover:text-slate-600 transition-colors">Privacy Policy</a>
             <a href="#" className="text-xs text-slate-400 hover:text-slate-600 transition-colors">Terms of Service</a>
           </div>
        </div>
      </div>
    </footer>
  );
};