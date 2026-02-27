
import React, { useState } from 'react';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });
  const [loading, setLoading] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message cannot be empty';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Please provide a bit more detail (min 10 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setStatus({ type: null, message: '' });

    try {
      const res = await fetch("https://uplife.duckdns.org/webhook/lexleeds-consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setStatus({ type: 'success', message: '✅ Request sent successfully! Our team will contact you soon.' });
        setFormData({ name: '', email: '', message: '' });
        setErrors({});
      } else {
        setStatus({ type: 'error', message: '❌ Submission failed. Please try again later.' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: '❌ Network error. Please check your connection.' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-24 bg-black text-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Build Something <span className="text-red-600">Great</span></h2>
            <p className="text-white/60 mb-12 text-lg">
              Partner with LexLeeds to transform your digital presence. Reach out today for a free audit and strategy session.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-full bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-500 text-xl">
                  <i className="fas fa-phone-alt"></i>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Call Us</p>
                  <p className="text-xl font-bold">+91 75696 01589</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-full bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-500 text-xl">
                  <i className="fas fa-envelope"></i>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Email Us</p>
                  <p className="text-xl font-bold">lexleedsdigitalsolutions@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-full bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-500 text-xl">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Find Us</p>
                  <p className="text-xl font-bold">Badangpet, Hyderabad 500058</p>
                </div>
              </div>
            </div>

            <div className="flex gap-5">
              <a href="https://www.facebook.com/share/1Ddg6gHr3Y/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center hover:bg-red-600 transition-all border border-white/10">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://www.instagram.com/lexleeds?igsh=MWlwcnB5aDY1NzhuMA%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center hover:bg-red-600 transition-all border border-white/10">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
            <h3 className="text-2xl font-bold text-black mb-8">Consult With Experts</h3>
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div>
                <input 
                  type="text" 
                  name="name"
                  placeholder="Your Name"
                  className={`w-full px-5 py-4 rounded-xl bg-slate-50 border ${errors.name ? 'border-red-500' : 'border-slate-200'} text-black focus:outline-none focus:ring-2 focus:ring-red-600 transition-all`}
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1 ml-2 font-medium">{errors.name}</p>}
              </div>

              <div>
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email Address"
                  className={`w-full px-5 py-4 rounded-xl bg-slate-50 border ${errors.email ? 'border-red-500' : 'border-slate-200'} text-black focus:outline-none focus:ring-2 focus:ring-red-600 transition-all`}
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1 ml-2 font-medium">{errors.email}</p>}
              </div>

              <div>
                <textarea 
                  name="message"
                  placeholder="How can we help?"
                  rows={4}
                  className={`w-full px-5 py-4 rounded-xl bg-slate-50 border ${errors.message ? 'border-red-500' : 'border-slate-200'} text-black focus:outline-none focus:ring-2 focus:ring-red-600 transition-all`}
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
                {errors.message && <p className="text-red-500 text-xs mt-1 ml-2 font-medium">{errors.message}</p>}
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className={`group w-full relative overflow-hidden bg-red-600 text-white font-bold py-5 rounded-xl transition-all shadow-lg active:scale-[0.98] ${loading ? 'cursor-not-allowed' : 'hover:bg-red-700'}`}
              >
                <div className={`flex items-center justify-center gap-3 transition-all duration-500 ${loading ? 'opacity-100' : 'opacity-100'}`}>
                  {loading ? (
                    <>
                      <div className="relative w-6 h-6">
                        <svg className="animate-spin w-full h-full text-white" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"></circle>
                          <path className="opacity-100" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <div className="absolute inset-0 animate-pulse bg-white/20 rounded-full"></div>
                      </div>
                      <span className="tracking-wide">Initiating Strategy...</span>
                    </>
                  ) : (
                    <span>Send Message</span>
                  )}
                </div>
              </button>
            </form>
            {status.message && (
              <div className={`mt-6 p-4 rounded-xl text-center font-bold text-sm ${status.type === 'success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600 animate-shake'}`}>
                {status.message}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
