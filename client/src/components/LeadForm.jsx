import React, { useState } from 'react';
import { Send, CheckCircle2, MessageSquare, AlertCircle, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function LeadForm({ productInquiryId, productInquiryName }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    userType: 'Homeowner',
    company: '',
    message: productInquiryName 
      ? `Hello, I am interested in learning more about your "${productInquiryName}" (SKU: ${productInquiryId || 'N/A'}) product. Please share catalogs and details.`
      : ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Prepare payload
    const payload = {
      ...formData,
      productInquiry: productInquiryId || null,
      productInquiryName: productInquiryName || ''
    };

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Failed to submit inquiry. Please try again.');
      }

      // Success
      setSuccess(true);
      setLoading(false);
      
      // Trigger celebrate confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#0B5D3B', '#C9A227', '#ffffff']
      });

    } catch (err) {
      console.error(err);
      setError(err.message || 'Something went wrong. Please connect with us directly.');
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-primary/10 shadow-xl text-center space-y-6 animate-fade-in font-sans">
        <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10 text-primary" />
        </div>
        <div className="space-y-2">
          <h3 className="font-serif text-2xl font-bold text-dark">Inquiry Submitted!</h3>
          <p className="text-sm text-dark/70 leading-relaxed max-w-sm mx-auto">
            Thank you for reaching out to Shah Industries. A senior relations executive will contact you within 24 business hours with catalogs and samples.
          </p>
        </div>
        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="https://wa.me/911941234567?text=Hello%20Shah%20Industries,%20I%20have%20submitted%20an%20inquiry%20form."
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md"
          >
            <MessageSquare className="w-4 h-4 fill-black" /> Speed up via WhatsApp
          </a>
          <button
            onClick={() => {
              setSuccess(false);
              setFormData({
                name: '',
                email: '',
                phone: '',
                userType: 'Homeowner',
                company: '',
                message: ''
              });
            }}
            className="py-2.5 px-5 rounded-full border border-dark/15 text-dark hover:bg-dark hover:text-white transition-all text-xs uppercase tracking-wider font-semibold"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 sm:p-8 border border-dark/5 shadow-xl space-y-6 font-sans">
      <div className="border-b border-dark/5 pb-4">
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary">
          {productInquiryName ? `Request Catalog: ${productInquiryName}` : 'Project Inquiry Form'}
        </h3>
        <p className="text-xs text-dark/60 mt-1">
          Specify details to receive architectural samples and technical documents.
        </p>
      </div>

      {error && (
        <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-dark/80 block mb-1.5">Full Name *</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="w-full text-sm px-4 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
          />
        </div>

        {/* User Type */}
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-dark/80 block mb-1.5">I am a(n) *</label>
          <select
            name="userType"
            value={formData.userType}
            onChange={handleChange}
            className="w-full text-sm px-4 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
          >
            <option value="Homeowner">Homeowner / End User</option>
            <option value="Architect">Architect</option>
            <option value="Interior Designer">Interior Designer</option>
            <option value="Builder/Contractor">Builder / Contractor</option>
            <option value="Commercial Client">Hotel / Commercial Client</option>
            <option value="Other">Other Category</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Email */}
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-dark/80 block mb-1.5">Email Address *</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className="w-full text-sm px-4 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-dark/80 block mb-1.5">Phone Number *</label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 94190 12345"
            className="w-full text-sm px-4 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
          />
        </div>
      </div>

      {/* Company Name */}
      {formData.userType !== 'Homeowner' && (
        <div className="animate-fade-in">
          <label className="text-xs font-semibold uppercase tracking-wider text-dark/80 block mb-1.5">Company / Firm Name *</label>
          <input
            type="text"
            name="company"
            required={formData.userType !== 'Homeowner'}
            value={formData.company}
            onChange={handleChange}
            placeholder="Studio Arch / Design LLC"
            className="w-full text-sm px-4 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40"
          />
        </div>
      )}

      {/* Message */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-dark/80 block mb-1.5">Message / Requirements *</label>
        <textarea
          name="message"
          rows="4"
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Please describe your requirements, project timelines, and thickness needs..."
          className="w-full text-sm px-4 py-3 rounded-lg border border-dark/15 focus:outline-none focus:border-primary transition-colors bg-cream/40 resize-y"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 px-6 rounded-lg bg-primary hover:bg-primary/95 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 border border-accent/20 transition-all shadow-md disabled:opacity-50"
      >
        {loading ? (
          <>
            <RefreshCw className="w-4 h-4 animate-spin" /> Processing Inquiry...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" /> Send Premium Inquiry
          </>
        )}
      </button>
    </form>
  );
}
