import React from 'react';
import { Fuel, HardHat, Ruler, Building2 } from 'lucide-react';

const industries = [
  { icon: Fuel, label: "Oilfield & Energy Services" },
  { icon: HardHat, label: "Engineering & EPC Firms" },
  { icon: Ruler, label: "Architecture & Design Practices" },
  { icon: Building2, label: "Enterprise Operations" },
];

export const Industries: React.FC = () => {
  return (
    <section className="py-24 bg-surface border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Industries We Support</h2>
          <p className="text-slate-500">We understand industry standards, compliance requirements, and delivery timelines.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {industries.map((item, i) => (
                <div key={i} className="flex flex-col items-center p-6 rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-accent/30 transition-all duration-300 group cursor-default">
                    <div className="p-4 rounded-full bg-slate-50 mb-4 text-slate-500 group-hover:text-accent group-hover:bg-indigo-50 transition-colors">
                      <item.icon 
                        strokeWidth={1.5} 
                        className="h-8 w-8 transition-transform duration-300 group-hover:scale-110" 
                      />
                    </div>
                    <span className="text-lg font-medium text-slate-800 text-center">{item.label}</span>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};