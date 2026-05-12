import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle, Info } from 'lucide-react';

const packages = [
  {
    id: 'weddings',
    number: '1',
    title: 'Weddings',
    description: 'Make your special day unforgettable with our tailored wedding entertainment.',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop',
    rate: 'LKR '
  },
  {
    id: 'parties',
    number: '2',
    title: 'Parties',
    description: 'High-energy performances to keep your guests dancing all night long.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop',
    rate: 'LKR '
  },
  {
    id: 'bday',
    number: '3',
    title: "B'day Parties",
    description: 'Celebrate another year with a bang! Customized setlists for your vibe.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8892b074ca?q=80&w=2070&auto=format&fit=crop',
    rate: 'LKR '
  },
  {
    id: 'corporate',
    number: '4',
    title: 'Corporate Events',
    description: 'Professional and engaging entertainment for your company gatherings.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop',
    rate: 'LKR '
  }
];

export default function Booking() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call - In a real app, this would send data to Google Sheets via an API/Webhook
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => setFormState('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="booking" className="py-24 md:py-32 relative overflow-hidden bg-brand-dark transition-colors duration-300">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Packages Section */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-mono text-brand-accent uppercase tracking-[0.3em] mb-4"
            >
              Services
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-brand-text"
            >
              Event Packages
            </motion.h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-brand-bg-secondary border border-brand-text/10 rounded-sm overflow-hidden group relative"
              >
                <div className="absolute top-4 right-4 z-10 text-6xl font-display font-bold text-brand-text/20 group-hover:text-brand-accent/30 transition-colors pointer-events-none">
                  0{pkg.number}
                </div>
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-bg-secondary to-transparent z-10"></div>
                  <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6 relative z-20 -mt-8">
                  <h4 className="text-xl font-display font-bold text-brand-text mb-2">
                    {pkg.title}
                  </h4>
                  <p className="text-brand-text-muted text-sm mb-4 h-16">{pkg.description}</p>
                  <div className="text-brand-accent font-mono font-bold tracking-widest border-t border-brand-text/10 pt-4">
                    {pkg.rate}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Booking & Payment Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Payment Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 space-y-8"
          >
            <div>
              <h3 className="text-3xl font-display font-bold mb-4 text-brand-text">Payment Details</h3>
              <div className="bg-brand-accent/10 border border-brand-accent/30 p-4 rounded-sm flex items-start gap-3 mb-6">
                <Info className="text-brand-accent shrink-0 mt-1" size={20} />
                <div className="text-sm text-brand-text-muted">
                  <p className="font-bold text-brand-text mb-1">Important Notice:</p>
                  <p>Only bank transfers are possible at the moment. A receipt will be sent via email once the payment is received in the account.</p>
                </div>
              </div>
            </div>

            <div className="bg-brand-bg-secondary border border-brand-text/10 p-6 rounded-sm space-y-4 font-mono text-sm">
              <div>
                <p className="text-brand-text-muted uppercase tracking-widest text-xs mb-1">Bank</p>
                <p className="text-brand-text text-lg">Commercial Bank</p>
              </div>
              <div>
                <p className="text-brand-text-muted uppercase tracking-widest text-xs mb-1">Branch</p>
                <p className="text-brand-text">Colombo 01</p>
              </div>
              <div>
                <p className="text-brand-text-muted uppercase tracking-widest text-xs mb-1">Account Name</p>
                <p className="text-brand-text">Raccoon Entertainment</p>
              </div>
              <div>
                <p className="text-brand-text-muted uppercase tracking-widest text-xs mb-1">Account No</p>
                <p className="text-brand-accent text-xl font-bold tracking-widest">1234 5678 9012</p>
              </div>
            </div>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8 bg-brand-bg-secondary border border-brand-text/10 p-8 md:p-10 rounded-sm shadow-2xl"
          >
            <h3 className="text-2xl font-display font-bold mb-6 text-brand-text">Submit Payment & Booking Details</h3>
            <p className="text-brand-text-muted text-sm mb-8">Fill out this form after making your bank transfer. Your booking will be recorded in our system.</p>

            {formState === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <CheckCircle className="text-brand-accent w-16 h-16 mb-6" />
                <h4 className="text-3xl font-display font-bold text-brand-text mb-4">Details Submitted</h4>
                <p className="text-brand-text-muted">Thank you! We will verify the payment and email your receipt shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-brand-text-muted uppercase tracking-widest">Booking No (if applicable)</label>
                    <input type="text" className="w-full bg-brand-dark border border-brand-text/10 focus:border-brand-accent text-brand-text px-4 py-3 outline-none transition-colors rounded-sm" placeholder="e.g. BK-1024" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-brand-text-muted uppercase tracking-widest">Package Type</label>
                    <select className="w-full bg-brand-dark border border-brand-text/10 focus:border-brand-accent text-brand-text px-4 py-3 outline-none transition-colors rounded-sm appearance-none">
                      <option value="1">Package 1 - Weddings</option>
                      <option value="2">Package 2 - Parties</option>
                      <option value="3">Package 3 - B'day Parties</option>
                      <option value="4">Package 4 - Corporate Events</option>
                      <option value="other">Other / Custom</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-brand-text-muted uppercase tracking-widest">Event Date</label>
                    <input type="date" required className="w-full bg-brand-dark border border-brand-text/10 focus:border-brand-accent text-brand-text px-4 py-3 outline-none transition-colors rounded-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-brand-text-muted uppercase tracking-widest">Location</label>
                    <input type="text" required className="w-full bg-brand-dark border border-brand-text/10 focus:border-brand-accent text-brand-text px-4 py-3 outline-none transition-colors rounded-sm" placeholder="Venue Name, City" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-brand-text-muted uppercase tracking-widest">Customer Name</label>
                    <input type="text" required className="w-full bg-brand-dark border border-brand-text/10 focus:border-brand-accent text-brand-text px-4 py-3 outline-none transition-colors rounded-sm" placeholder="Full Name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-brand-text-muted uppercase tracking-widest">Contact No</label>
                    <input type="tel" required className="w-full bg-brand-dark border border-brand-text/10 focus:border-brand-accent text-brand-text px-4 py-3 outline-none transition-colors rounded-sm" placeholder="+94 77 123 4567" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-brand-text-muted uppercase tracking-widest">Email Address</label>
                    <input type="email" required className="w-full bg-brand-dark border border-brand-text/10 focus:border-brand-accent text-brand-text px-4 py-3 outline-none transition-colors rounded-sm" placeholder="email@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-brand-text-muted uppercase tracking-widest">Address</label>
                    <input type="text" required className="w-full bg-brand-dark border border-brand-text/10 focus:border-brand-accent text-brand-text px-4 py-3 outline-none transition-colors rounded-sm" placeholder="Full Address" />
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={formState === 'submitting'}
                  className="w-full bg-brand-accent hover:bg-brand-text text-white hover:text-brand-dark font-display font-bold uppercase tracking-widest py-4 px-8 transition-all duration-300 flex items-center justify-center gap-2 rounded-sm disabled:opacity-70 disabled:cursor-not-allowed mt-8"
                >
                  {formState === 'submitting' ? (
                    <span className="animate-pulse">Submitting...</span>
                  ) : (
                    <>
                      Submit Details <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
