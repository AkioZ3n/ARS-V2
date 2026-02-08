import React from 'react';
import { Globe, Clock, MessageSquare } from 'lucide-react';

export const GlobalDelivery: React.FC = () => {
  return (
    <section className="py-24 bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-6">Global Expertise. Local Understanding.</h2>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-16 leading-relaxed">
          We operate as an extension of your team—aligned with global business standards, working hours, and expectations.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 group cursor-default">
            <div className="inline-block transition-transform duration-300 group-hover:scale-110 group-hover:text-accent text-accent">
              <Clock strokeWidth={1.5} className="w-10 h-10 mx-auto mb-4" />
            </div>
            <h4 className="text-slate-900 font-semibold mb-2">Overlapping Time Zones</h4>
            <p className="text-slate-500 text-sm">Collaboration happens in real-time during your business day.</p>
          </div>
          <div className="p-6 group cursor-default">
            <div className="inline-block transition-transform duration-300 group-hover:scale-110 group-hover:text-accent text-accent">
              <Globe strokeWidth={1.5} className="w-10 h-10 mx-auto mb-4" />
            </div>
            <h4 className="text-slate-900 font-semibold mb-2">Long-term Partnership</h4>
            <p className="text-slate-500 text-sm">We build dedicated teams that retain knowledge of your specific standards.</p>
          </div>
          <div className="p-6 group cursor-default">
            <div className="inline-block transition-transform duration-300 group-hover:scale-110 group-hover:text-accent text-accent">
              <MessageSquare strokeWidth={1.5} className="w-10 h-10 mx-auto mb-4" />
            </div>
            <h4 className="text-slate-900 font-semibold mb-2">Reliable Communication</h4>
            <p className="text-slate-500 text-sm">Clear reporting and responsive support channels.</p>
          </div>
        </div>
      </div>
    </section>
  );
};