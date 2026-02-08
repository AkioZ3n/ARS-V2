import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-background border-t border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-accent font-semibold tracking-wide uppercase text-sm mb-3">About Us</h2>
        <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-8 tracking-tight">
          Reliable. Precise. Globally Aligned.
        </h3>
        <p className="text-xl text-slate-700 leading-relaxed mb-6">
          Axion Remote Services is a global outsourcing partner delivering accounting, audit support, data management, and drafting services focused on accuracy, reliability, and operational efficiency.
        </p>
        <p className="text-lg text-slate-500 leading-relaxed">
          We help businesses reduce workload, control costs, and maintain precision—without compromising quality.
        </p>
      </div>
    </section>
  );
};