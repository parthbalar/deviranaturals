'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { submitContactInquiry } from '@/app/actions/contact';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    const data = new FormData();
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('subject', formData.subject);
    data.append('message', formData.message);

    try {
      const result = await submitContactInquiry(data);

      if (result.success) {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        
        // Reset success message after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        setIsSubmitting(false);
        setErrorMessage(result.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setIsSubmitting(false);
      setErrorMessage('An unexpected error occurred.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 selection:bg-stone-800 selection:text-white font-sans pt-32 pb-32">
      
      {/* ================= HEADER ================= */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-24">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 max-w-3xl"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-stone-400 block">
            Client Concierge
          </span>
          <h1 className="text-5xl sm:text-7xl font-light tracking-tighter leading-[1.05] text-stone-900">
            How may we assist you?
          </h1>
          <p className="text-sm text-stone-500 font-light leading-relaxed max-w-lg pt-4">
            Our concierge team is available to provide personalized ritual guidance, formulation insights, and support regarding your orders.
          </p>
        </motion.div>
      </div>

      {/* ================= SPLIT LAYOUT ================= */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        
        {/* LEFT COLUMN: Contact Details */}
        <div className="lg:col-span-5 space-y-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-10"
          >
            {/* Direct Inquiries */}
            <div className="space-y-4">
              <h3 className="text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 border-b border-stone-200/80 pb-3">
                Direct Inquiries
              </h3>
              <div className="space-y-2 pt-2">
                <p className="text-sm font-light text-stone-900">Client Care: <a href="mailto:concierge@deviranaturals.com" className="text-stone-500 hover:text-stone-900 transition-colors">concierge@deviranaturals.com</a></p>
                <p className="text-sm font-light text-stone-900">Press & Media: <a href="mailto:press@deviranaturals.com" className="text-stone-500 hover:text-stone-900 transition-colors">press@deviranaturals.com</a></p>
                <p className="text-sm font-light text-stone-900">Wholesale: <a href="mailto:partners@deviranaturals.com" className="text-stone-500 hover:text-stone-900 transition-colors">partners@deviranaturals.com</a></p>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="space-y-4">
              <h3 className="text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 border-b border-stone-200/80 pb-3">
                Hours of Operation
              </h3>
              <div className="space-y-2 pt-2 text-sm font-light text-stone-500">
                <p>Monday – Friday</p>
                <p>9:00 AM – 6:00 PM (EST)</p>
                <p className="pt-2 italic text-stone-400">Please allow 24-48 hours for a response from our team.</p>
              </div>
            </div>

            {/* Corporate Office */}
            <div className="space-y-4">
              <h3 className="text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 border-b border-stone-200/80 pb-3">
                Corporate Atelier
              </h3>
              <div className="space-y-2 pt-2 text-sm font-light text-stone-500">
                <p>Devira Naturals</p>
                <p>124 Botanical Way, Suite 400</p>
                <p>New York, NY 10012</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Contact Form */}
        <div className="lg:col-span-7">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400 border-b border-stone-200/80 pb-3 mb-8">
              Send a Message
            </h3>

            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white border border-stone-200/80 p-8 text-center space-y-4"
              >
                <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-900">Inquiry Received</p>
                <p className="text-sm font-light text-stone-500">Thank you. A member of our concierge team will review your message and respond shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                
                {errorMessage && (
                  <p className="text-xs text-red-600 font-medium">{errorMessage}</p>
                )}

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <input 
                      type="text" 
                      name="name"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-stone-300 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-stone-900 transition-colors rounded-none peer"
                      placeholder=" "
                    />
                    <label 
                      htmlFor="name" 
                      className="absolute left-0 top-3 text-sm text-stone-400 font-light transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-stone-900 peer-valid:-top-4 peer-valid:text-[10px] peer-valid:uppercase peer-valid:tracking-widest"
                    >
                      Full Name
                    </label>
                  </div>

                  <div className="relative group">
                    <input 
                      type="email" 
                      name="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-stone-300 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-stone-900 transition-colors rounded-none peer"
                      placeholder=" "
                    />
                    <label 
                      htmlFor="email" 
                      className="absolute left-0 top-3 text-sm text-stone-400 font-light transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-stone-900 peer-valid:-top-4 peer-valid:text-[10px] peer-valid:uppercase peer-valid:tracking-widest"
                    >
                      Email Address
                    </label>
                  </div>
                </div>

                {/* Subject Line */}
                <div className="relative group pt-4">
                  <select 
                    name="subject"
                    id="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-stone-300 py-3 text-sm font-light text-stone-900 focus:outline-none focus:border-stone-900 transition-colors rounded-none appearance-none"
                  >
                    <option value="" disabled className="text-stone-400">Select Inquiry Type</option>
                    <option value="order">Order Support & Tracking</option>
                    <option value="formulation">Formulation & Ritual Advice</option>
                    <option value="wholesale">Wholesale & Partnerships</option>
                    <option value="press">Press & Media</option>
                    <option value="other">Other Inquiry</option>
                  </select>
                  {/* Custom select arrow */}
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none mt-2">
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L5 5L9 1" stroke="#1c1c1c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>

                {/* Message Box */}
                <div className="relative group pt-4">
                  <textarea 
                    name="message"
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-transparent border-b border-stone-300 py-3 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-stone-900 transition-colors rounded-none resize-none peer"
                    placeholder=" "
                  ></textarea>
                  <label 
                    htmlFor="message" 
                    className="absolute left-0 top-6 text-sm text-stone-400 font-light transition-all peer-focus:-top-1 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-stone-900 peer-valid:-top-1 peer-valid:text-[10px] peer-valid:uppercase peer-valid:tracking-widest"
                  >
                    Your Message
                  </label>
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-stone-900 text-white text-[10px] font-bold uppercase tracking-[0.25em] py-5 hover:bg-black transition-all duration-300 disabled:bg-stone-400 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Transmitting...' : 'Send Inquiry'}
                  </button>
                </div>

              </form>
            )}
          </motion.div>
        </div>

      </div>
    </div>
  );
}