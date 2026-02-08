import React, { useState } from 'react';
import { Plus, Minus, CheckCircle } from 'lucide-react';

interface ReasonItem {
  id: number;
  title: string;
  summary: string;
  details: string;
}

const items: ReasonItem[] = [
  {
    id: 1,
    title: "Precision-First Delivery",
    summary: "Accuracy is our non-negotiable metric.",
    details: "Whether it's balancing a ledger or drafting a schematic, our multi-level quality control systems ensure every deliverable meets strict industry standards before it reaches your inbox."
  },
  {
    id: 2,
    title: "Cost-Efficient Global Talent",
    summary: "Reduce overhead without quality compromise.",
    details: "We leverage a global workforce to provide high-quality support at a fraction of the cost of local hiring, allowing you to reinvest savings into business growth."
  },
  {
    id: 3,
    title: "Globally Aligned Workflows",
    summary: "We work when you work.",
    details: "Our teams operate with overlapping time zones, ensuring clear communication, timely updates, and a collaborative partnership that feels local."
  },
  {
    id: 4,
    title: "Scalable Support",
    summary: "Grow your team on demand.",
    details: "Start with a single bookkeeper or drafter and scale up to a full dedicated team as your project requirements expand. We adapt to your workload."
  }
];

export const WhyUs: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="methodology" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          
          <div>
            <h2 className="text-accent font-bold tracking-widest uppercase text-xs mb-4">Why Axion Remote Services</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Why Leading Businesses Choose Us</h3>
            <p className="text-slate-600 text-xl mb-12 leading-relaxed font-light">
               We focus on what matters most: accuracy, reliability, and accountability.
            </p>

            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="border-b border-slate-200 last:border-0 pb-4">
                  <button 
                    onClick={() => toggle(item.id)}
                    className="w-full flex items-center justify-between py-5 text-left group focus:outline-none"
                  >
                    <div>
                      <h4 className={`text-xl font-bold transition-colors duration-200 tracking-tight ${openId === item.id ? 'text-accent' : 'text-slate-900 group-hover:text-accent'}`}>
                        {item.title}
                      </h4>
                      <p className={`text-base mt-2 transition-colors duration-200 font-medium ${openId === item.id ? 'text-slate-600' : 'text-slate-500'}`}>
                        {item.summary}
                      </p>
                    </div>
                    <div className={`p-2 rounded-full transition-colors ${openId === item.id ? 'bg-indigo-50 text-accent' : 'bg-slate-100 text-slate-400'}`}>
                      {openId === item.id ? <Minus strokeWidth={1.5} size={18} /> : <Plus strokeWidth={1.5} size={18} />}
                    </div>
                  </button>
                  
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${openId === item.id ? 'max-h-48 opacity-100 mb-4' : 'max-h-0 opacity-0'}`}
                  >
                    <p className="text-slate-600 text-base leading-relaxed pr-8 pl-1">
                      {item.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Side: Process Flow */}
          <div className="relative pt-8 lg:pt-0">
             <div className="bg-white p-10 rounded-2xl border border-slate-200 shadow-2xl shadow-slate-200/50">
                <h4 className="text-slate-900 font-bold text-lg mb-10 tracking-tight">Implementation Process</h4>
                <div className="relative space-y-10">
                  {/* Vertical Line */}
                  <div className="absolute left-[19px] top-2 bottom-4 w-0.5 bg-slate-100 -z-10"></div>
                  
                  {[
                    "Requirement Mapping",
                    "Dedicated Team Assignment",
                    "Quality Control & Review",
                    "Secure Delivery & Support"
                  ].map((step, idx) => (
                    <div key={idx} className="flex items-center gap-6">
                      <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-accent font-mono text-sm font-bold z-10 shadow-sm">
                        0{idx + 1}
                      </div>
                      <div className="bg-slate-50 rounded-lg px-6 py-4 border border-slate-100 flex-grow hover:border-slate-200 transition-colors">
                        <span className="text-slate-700 font-semibold">{step}</span>
                      </div>
                    </div>
                  ))}
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};