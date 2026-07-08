import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import { ContactForm, ContactFormError } from '../types';

export default function ContactSection() {
  const [form, setForm] = useState<ContactForm>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<ContactFormError>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  // Simple validation helper
  const validateForm = (): boolean => {
    const tempErrors: ContactFormError = {};
    let isValid = true;

    if (!form.name.trim()) {
      tempErrors.name = 'Please enter your name.';
      isValid = false;
    }

    if (!form.email.trim()) {
      tempErrors.email = 'Please enter your email.';
      isValid = false;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) {
        tempErrors.email = 'Please enter a valid email address.';
        isValid = false;
      }
    }

    if (!form.subject.trim()) {
      tempErrors.subject = 'Please select or enter a subject.';
      isValid = false;
    }

    if (!form.message.trim()) {
      tempErrors.message = 'Please enter a message.';
      isValid = false;
    } else if (form.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters.';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  // Submit Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate backend submission delay of 1.5 seconds
    setTimeout(() => {
      setIsSubmitting(false);
      // Simulate random occasional error for full test coverage, or always succeed.
      // Usually, we always want success for good user experience but let's make it 95% success.
      if (Math.random() > 0.05) {
        setSubmitStatus('success');
        // Reset form on success
        setForm({ name: '', email: '', subject: '', message: '' });
        setErrors({});
      } else {
        setSubmitStatus('error');
      }
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title details */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl text-slate-800 font-bold tracking-tight">
            Have questions? Let's chat!
          </h2>
          <p className="text-slate-500 font-medium text-sm sm:text-base leading-relaxed">
            Interested in setting up Kids-CodePlay for your school district, preschool, or family? Get in touch with our support crew. We respond in under 24 hours!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Left Column Information Details */}
          <div className="lg:col-span-4 space-y-8">
            <h3 className="text-2xl font-bold font-display text-slate-800">Contact Info</h3>
            <p className="text-slate-500 font-medium text-sm leading-relaxed">
              For academic institutional partnerships, group licenses, custom integrations, or simple feedback, feel free to drop by our central office or ping our hotlines.
            </p>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-2xl bg-brand-blue/15 text-brand-blue flex items-center justify-center shrink-0">
                  <Mail size={18} className="stroke-[2.5]" />
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400 font-bold uppercase tracking-wider">Email Us</span>
                  <a href="mailto:support@kidscodeplay.app" className="text-slate-700 font-semibold hover:text-brand-blue text-sm transition-colors">
                    support@kidscodeplay.app
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-2xl bg-brand-pink/15 text-brand-pink flex items-center justify-center shrink-0">
                  <Phone size={18} className="stroke-[2.5]" />
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400 font-bold uppercase tracking-wider">Call Hotline</span>
                  <a href="tel:+1800555CODE" className="text-slate-700 font-semibold hover:text-brand-pink text-sm transition-colors">
                    1-800-555-CODE (2633)
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-2xl bg-brand-purple/40 text-brand-purple-dark flex items-center justify-center shrink-0">
                  <MapPin size={18} className="stroke-[2.5]" />
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400 font-bold uppercase tracking-wider">Our Lab</span>
                  <span className="text-slate-700 font-semibold text-sm">
                    120 Sandbox Way, Suite 404, Silicon Valley, CA
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column Interactive Form Panel */}
          <div className="lg:col-span-8">
            <div className="bg-slate-50 border border-slate-100 rounded-[2.5rem] p-6 sm:p-8 shadow-sm relative overflow-hidden">
              
              {/* Form submit response modals overlay */}
              <AnimatePresence mode="wait">
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white/95 flex flex-col items-center justify-center text-center p-6 z-20"
                  >
                    <CheckCircle2 size={56} className="text-green-500 mb-4 animate-bounce" />
                    <h4 className="text-xl font-bold text-slate-800 font-display">Message Sent Successfully!</h4>
                    <p className="text-slate-500 text-xs sm:text-sm font-medium max-w-sm mt-2 leading-relaxed">
                      Yay! Your message has safely landed in our server inbox. One of our support star-guides will get back to you shortly!
                    </p>
                    <button
                      onClick={() => setSubmitStatus(null)}
                      className="mt-6 bg-brand-blue hover:bg-brand-blue-dark text-white font-display font-semibold text-xs px-6 py-3 rounded-xl shadow-md cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white/95 flex flex-col items-center justify-center text-center p-6 z-20"
                  >
                    <AlertTriangle size={56} className="text-red-500 mb-4 animate-pulse" />
                    <h4 className="text-xl font-bold text-slate-800 font-display">Submission Failed</h4>
                    <p className="text-slate-500 text-xs sm:text-sm font-medium max-w-sm mt-2 leading-relaxed">
                      Uh-oh! It seems there was a temporary connectivity issue. Please check your network connection and try again.
                    </p>
                    <button
                      onClick={() => setSubmitStatus(null)}
                      className="mt-6 bg-slate-800 hover:bg-slate-900 text-white font-display font-semibold text-xs px-6 py-3 rounded-xl shadow-md cursor-pointer"
                    >
                      Retry Now
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Real Form element */}
              <form onSubmit={handleSubmit} className="space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Full Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Mama Stephanie"
                      disabled={isSubmitting}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={`w-full bg-white border rounded-2xl px-4 py-3 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all ${
                        errors.name ? 'border-red-400 ring-1 ring-red-400' : 'border-slate-200'
                      }`}
                    />
                    {errors.name && <p className="text-[10px] text-red-500 font-bold pl-1 mt-0.5">{errors.name}</p>}
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="e.g. stephanie@gmail.com"
                      disabled={isSubmitting}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={`w-full bg-white border rounded-2xl px-4 py-3 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all ${
                        errors.email ? 'border-red-400 ring-1 ring-red-400' : 'border-slate-200'
                      }`}
                    />
                    {errors.email && <p className="text-[10px] text-red-500 font-bold pl-1 mt-0.5">{errors.email}</p>}
                  </div>
                </div>

                {/* Subject Selection dropdown */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Subject</label>
                  <select
                    disabled={isSubmitting}
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className={`w-full bg-white border rounded-2xl px-4 py-3 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all ${
                      errors.subject ? 'border-red-400 ring-1 ring-red-400' : 'border-slate-200'
                    }`}
                  >
                    <option value="">-- Choose Subject category --</option>
                    <option value="Family Plan">Family Plan Subscription</option>
                    <option value="School License">Academic School Licenses</option>
                    <option value="App Bug Report">Bug Report / Technical Help</option>
                    <option value="Other Feedback">Other Inquiries/Feedback</option>
                  </select>
                  {errors.subject && <p className="text-[10px] text-red-500 font-bold pl-1 mt-0.5">{errors.subject}</p>}
                </div>

                {/* Message text area */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">Your Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us what you'd love to learn or ask today..."
                    disabled={isSubmitting}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`w-full bg-white border rounded-2xl px-4 py-3 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all resize-none ${
                      errors.message ? 'border-red-400 ring-1 ring-red-400' : 'border-slate-200'
                    }`}
                  />
                  {errors.message && <p className="text-[10px] text-red-500 font-bold pl-1 mt-0.5">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-pink hover:bg-pink-600 disabled:opacity-50 text-white font-display font-bold text-sm py-4 px-6 rounded-2xl shadow-lg shadow-brand-pink/20 transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer active:scale-99"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Transmitting Code...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Transmit Message
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
