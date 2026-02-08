import React from 'react';
import { Layout, Database, FileText, FileSpreadsheet, Calculator, Settings } from 'lucide-react';

const services = [
  {
    icon: FileSpreadsheet,
    title: "Financial & Audit Support",
    description: "Comprehensive audit preparation, reconciliations, and reporting assistance to ensure rigorous financial compliance."
  },
  {
    icon: Calculator,
    title: "Bookkeeping & Accounting",
    description: "Daily ledgers, accounts payable/receivable management, and monthly financial reporting for global businesses."
  },
  {
    icon: Database,
    title: "Data Entry & Documentation",
    description: "Structured data management, digitization, and document control to keep your operations organized and audit-ready."
  },
  {
    icon: Layout,
    title: "CAD & Engineering Drawings",
    description: "Accurate 2D and 3D CAD drawings, as-built documentation, redlines, and revisions delivered to industry standards."
  },
  {
    icon: FileText,
    title: "Technical Drafting Services",
    description: "Reliable drafting support for engineering, EPC, and architectural teams handling complex workloads."
  },
  {
    icon: Settings,
    title: "Custom Outsourcing",
    description: "Tailored back-office workflows designed specifically around your processes and growth plans."
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-background relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <h2 className="text-gold font-bold tracking-widest uppercase text-xs mb-4">Our Core Services</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Precision-driven support for growing businesses</h3>
          <p className="text-slate-600 text-xl leading-relaxed font-light">
            We provide the financial and technical backend tailored for engineering and professional firms worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group relative p-8 glass-card rounded-2xl hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-gold/5 hover:border-gold/30"
            >
              <div className="h-12 w-12 rounded-lg bg-slate-50 flex items-center justify-center mb-6 text-slate-600 group-hover:bg-gold group-hover:text-white transition-colors duration-300">
                <service.icon 
                  strokeWidth={1.5} 
                  className="h-6 w-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" 
                />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3 tracking-tight group-hover:text-gold transition-colors">
                {service.title}
              </h4>
              <p className="text-slate-600 text-base leading-relaxed font-normal">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};