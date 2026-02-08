import React from 'react';
import { ShieldCheck, Users, FileCheck, Clock } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const items = [
    { icon: ShieldCheck, text: "NDA & Data-Secure" },
    { icon: Users, text: "Dedicated Project Managers" },
    { icon: FileCheck, text: "Quality Control Systems" },
    { icon: Clock, text: "Globally Aligned Timelines" },
  ];

  return (
    <section className="border-y border-slate-200 bg-surface py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
           {items.map((item, idx) => (
             <div key={idx} className="flex flex-col items-center justify-center text-center space-y-3 group cursor-default">
               <div className="p-3 rounded-full bg-white shadow-sm border border-slate-100 group-hover:border-gold/30 group-hover:shadow-md transition-all duration-300 text-slate-400">
                 <item.icon strokeWidth={1.5} className="w-6 h-6 transition-transform duration-300 group-hover:scale-110 group-hover:text-gold" />
               </div>
               <span className="text-sm font-medium tracking-wide text-slate-600 group-hover:text-slate-900 transition-colors">{item.text}</span>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};