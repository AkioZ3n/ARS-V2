import React from 'react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
      {/* 1️⃣ Subtle Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        
        {/* Soft Animated Gradient - Gold & Blue */}
        <div className="absolute -top-[20%] left-[20%] w-[800px] h-[800px] rounded-full bg-blue-100/40 blur-[120px] animate-pulse-slow mix-blend-multiply opacity-50"></div>
        <div className="absolute bottom-[10%] -right-[10%] w-[600px] h-[600px] rounded-full bg-yellow-100/60 blur-[100px] animate-pulse-slow mix-blend-multiply opacity-60" style={{ animationDelay: '2s' }}></div>

        {/* Grid Shimmer */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black,transparent)]">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/10 to-transparent skew-x-12 translate-x-[-100%] animate-[shimmer_8s_infinite]"></div>
        </div>

        {/* Light Field / Beam Texture */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
           <div className="absolute top-0 left-1/4 w-[1px] h-[40%] bg-gradient-to-b from-transparent via-accent/20 to-transparent opacity-0 animate-[fadeIn_3s_ease-in-out_infinite_alternate]"></div>
           <div className="absolute top-0 right-1/4 w-[1px] h-[60%] bg-gradient-to-b from-transparent via-gold/20 to-transparent opacity-0 animate-[fadeIn_5s_ease-in-out_infinite_alternate]" style={{animationDelay: '1s'}}></div>
        </div>

        {/* Particle Drift */}
        <div className="absolute top-1/3 left-1/4 w-1 h-1 bg-accent/20 rounded-full animate-drift" style={{animationDuration: '15s'}}></div>
        <div className="absolute bottom-1/3 right-1/3 w-1.5 h-1.5 bg-gold/40 rounded-full animate-drift" style={{animationDuration: '20s', animationDelay: '2s'}}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="max-w-5xl mx-auto text-center">
          
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 backdrop-blur-sm mb-10 animate-slide-up opacity-0" style={{ animationDelay: '0.1s' }}>
            <span className="text-xs font-bold tracking-wide text-gold uppercase">Trusted by Global Businesses</span>
          </div>
          
          <h1 className="animate-slide-up opacity-0 text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tighter text-slate-900 mb-8 leading-[0.9]" style={{ animationDelay: '0.2s' }}>
            Precision Accounting & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-slate-700 to-gold">
              Data Services
            </span>
          </h1>
          
          <p className="animate-slide-up opacity-0 text-xl md:text-2xl font-light text-slate-600 max-w-3xl mx-auto mb-12 leading-relaxed tracking-wide" style={{ animationDelay: '0.3s' }}>
            Accurate bookkeeping, audit support, and CAD drafting delivered globally. We provide the backend infrastructure so you can focus on growth.
          </p>
          
          <div className="animate-slide-up opacity-0 flex flex-col sm:flex-row items-center justify-center gap-6" style={{ animationDelay: '0.4s' }}>
            <Button variant="primary" withArrow onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})} className="px-8 py-4 text-base bg-slate-900 hover:bg-slate-800">
              Get a Free Consultation
            </Button>
            <Button variant="secondary" onClick={() => document.getElementById('services')?.scrollIntoView({behavior: 'smooth'})} className="px-8 py-4 text-base">
              View Services
            </Button>
          </div>

          <div className="mt-16 flex items-center justify-center gap-8 text-sm font-medium text-slate-400 animate-slide-up opacity-0" style={{ animationDelay: '0.5s' }}>
            <span>Engineering-grade accuracy</span>
            <span className="hidden sm:inline text-gold/50">•</span>
            <span>Secure workflows</span>
            <span className="hidden sm:inline text-gold/50">•</span>
            <span>Scalable support</span>
          </div>
        </div>
      </div>
    </section>
  );
};