import React, { useState } from 'react';
import { Button } from './Button';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    const jsonData = Object.fromEntries(formData.entries());
    
    try {
      const response = await fetch('https://formspree.io/f/meezndgd', {
        method: 'POST',
        body: JSON.stringify(jsonData),
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        const data = await response.json();
        if (Object.prototype.hasOwnProperty.call(data, 'errors')) {
          const messages = data.errors.map((err: any) => {
            if (err.field) {
               // Capitalize field name for better readability
               const fieldName = err.field.charAt(0).toUpperCase() + err.field.slice(1);
               return `${fieldName} ${err.message}`;
            }
            return err.message;
          }).join(', ');
          setErrorMessage(messages);
        } else {
           setErrorMessage('There was a problem submitting your form.');
        }
        setStatus('error');
      }
    } catch (error) {
      setErrorMessage('Network error. Please try again later.');
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden">
      
      {/* Strong Background Glow for final CTA emphasis */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-indigo-50/50 to-white opacity-80 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Container with High Contrast Border */}
        <div className="relative rounded-3xl p-[1px] bg-gradient-to-b from-slate-200 to-slate-100 overflow-hidden shadow-2xl shadow-slate-200/60">
          <div className="absolute inset-0 bg-white/90 backdrop-blur-xl"></div>
          
          <div className="relative px-6 py-16 md:px-12 md:py-20 flex flex-col lg:flex-row gap-16 items-start">
            
            {/* CTA Text Side */}
            <div className="flex-1 space-y-6">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-slate-900 leading-tight">
                Let’s build an efficient support system.
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed font-light">
                Ready to optimize your operations? Tell us about your accounting, data, or drafting needs. We’ll show you how Axion Remote Services can support your growth with precision and confidence.
              </p>
              <div className="pt-4">
                 <div className="flex flex-col space-y-2">
                    <span className="text-sm text-slate-500 font-mono uppercase tracking-widest">Support Coverage Worldwide</span>
                 </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="w-full lg:w-[480px] bg-white rounded-xl border border-slate-200 p-6 md:p-8 shadow-sm">
              {status === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 animate-fade-in">
                  <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent</h3>
                  <p className="text-slate-500">
                    Thank you for reaching out. Our team will review your inquiry and get back to you within 24 hours.
                  </p>
                  <Button 
                    variant="outline" 
                    className="mt-8"
                    onClick={() => setStatus('idle')}
                    type="button"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Name</label>
                      <input 
                        id="name"
                        name="name"
                        type="text" 
                        required
                        className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all" 
                        placeholder="Full Name" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="company" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Company</label>
                      <input 
                        id="company"
                        name="company"
                        type="text" 
                        className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all" 
                        placeholder="Company" 
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Email</label>
                    <input 
                      id="email"
                      name="email"
                      type="email" 
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all" 
                      placeholder="name@company.com" 
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="service" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Service of Interest</label>
                    <div className="relative">
                      <select 
                        id="service"
                        name="Service of Interest"
                        className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all appearance-none"
                        defaultValue="Financial & Audit Support"
                      >
                        <option value="Financial & Audit Support">Financial & Audit Support</option>
                        <option value="Bookkeeping & Accounting">Bookkeeping & Accounting</option>
                        <option value="Data Entry & Documentation">Data Entry & Documentation</option>
                        <option value="CAD & Engineering Drawings">CAD & Engineering Drawings</option>
                        <option value="Digital Back-Office Services">Digital Back-Office Services</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                     <label htmlFor="message" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Message</label>
                     <textarea 
                       id="message"
                       name="message"
                       required
                       rows={3} 
                       className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none" 
                       placeholder="Brief details..."
                     ></textarea>
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-md border border-red-200">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage || "Something went wrong. Please try again."}</span>
                    </div>
                  )}

                  <div className="pt-2">
                    <Button 
                      type="submit" 
                      fullWidth 
                      variant="primary" 
                      withArrow={status !== 'submitting'}
                      disabled={status === 'submitting'}
                      className="py-3"
                    >
                      {status === 'submitting' ? (
                        <span className="flex items-center gap-2">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </span>
                      ) : (
                        "Start Consultation"
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};