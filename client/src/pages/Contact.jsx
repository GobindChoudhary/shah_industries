import React from 'react';
import { Phone, Mail, Clock, MapPin, MessageSquare } from 'lucide-react';
import LeadForm from '../components/LeadForm';

export default function Contact() {
  return (
    <div className="min-h-screen bg-dark font-sans pb-24">

      {/* Hero Header */}
      <section className="relative py-20 px-4 text-center space-y-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent" />
        <div className="relative z-10">
          <span className="text-white/40 uppercase tracking-[0.25em] font-mono text-[10px] font-medium block">
            Connect With Our Specialists
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-wide text-white mt-3">
            Contact Our Showroom
          </h1>
          <p className="text-[14px] text-white/40 max-w-xl mx-auto font-light leading-relaxed mt-4">
            Have an active project? Request physical samples, visit our material library in Srinagar, or schedule a virtual catalog walkthrough.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12">

        {/* Left Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-white">Get in Touch</h2>
            <p className="text-[14px] text-white/40 leading-[1.8] font-light">
              Our showroom consultants are available to assist you in selecting thicknesses, matching wood grains, and placing orders.
            </p>
          </div>

          <div className="card-glass rounded-2xl p-6 sm:p-8 space-y-6">
            {[
              { icon: <MapPin className="w-5 h-5" />, label: 'Showroom Address', content: 'Shah Industries Building, NH44 Bypass Road, Srinagar, Jammu & Kashmir, 190001' },
              { icon: <Phone className="w-5 h-5" />, label: 'Phone Numbers', content: <><a href="tel:+911942445566" className="hover:text-white transition-colors">+91 194 244 5566</a><br /><a href="tel:+919419012345" className="hover:text-white transition-colors">+91 94190 12345 (Sales)</a></> },
              { icon: <Mail className="w-5 h-5" />, label: 'Email', content: <a href="mailto:info@shahindustries.in" className="hover:text-white transition-colors">info@shahindustries.in</a> },
              { icon: <Clock className="w-5 h-5" />, label: 'Business Hours', content: <span className="font-mono text-[11px]">Mon - Sat: 10:00 AM - 7:00 PM<br />Sunday: Closed</span> }
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/50 shrink-0">
                  {item.icon}
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-[0.15em] text-white/25 font-medium block">{item.label}</span>
                  <div className="text-[13px] text-white/50 font-light leading-relaxed">{item.content}</div>
                </div>
              </div>
            ))}
          </div>

          {/* WhatsApp */}
          <div className="card-glass p-6 rounded-2xl flex items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-[13px] font-semibold text-white">Need an instant response?</h4>
              <p className="text-[11px] text-white/30 font-light">Chat directly with a sales executive.</p>
            </div>
            <a
              href="https://wa.me/911941234567?text=Hello%20Shah%20Industries,%20I%20have%20an%20interior%20material%20requirement."
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-5 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono font-semibold text-[10px] uppercase tracking-wider flex items-center gap-2 transition-all shrink-0"
            >
              <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
            </a>
          </div>
        </div>

        {/* Right Column: Lead Form */}
        <div className="lg:col-span-7">
          <LeadForm />
        </div>
      </div>

      {/* Google Map */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="text-center mb-8">
          <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-white/25 font-medium block">Showroom Location</span>
          <h3 className="font-display text-xl sm:text-2xl font-medium text-white mt-2">Visit Our Material Gallery</h3>
        </div>
        <div className="w-full h-96 rounded-2xl overflow-hidden border border-white/5">
          <iframe
            title="Shah Industries Srinagar Showroom"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52843.51862590795!2d74.76756855!3d34.1350616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e18f2f45ec7db7%3A0xe10439cc763b0d1e!2sSrinagar%2C%20Jammu%20and%20Kashmir!5e0!3m2!1sen!2sin!4v1714856012423!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
}
