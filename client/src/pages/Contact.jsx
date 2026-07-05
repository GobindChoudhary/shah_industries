import React from 'react';
import { Phone, Mail, Clock, MapPin, MessageSquare } from 'lucide-react';
import LeadForm from '../components/LeadForm';

export default function Contact() {
  return (
    <div className="min-h-screen bg-cream font-sans pb-24">
      
      {/* Hero Header */}
      <section className="bg-dark text-white py-16 px-4 text-center space-y-3">
        <span className="text-accent uppercase tracking-[0.2em] font-semibold text-xs block">
          Connect With Our Specialists
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide">
          Contact Our Showroom
        </h1>
        <p className="text-sm text-white/60 max-w-xl mx-auto font-light leading-relaxed">
          Have an active project? Request physical samples, visit our material library in Srinagar, or schedule a virtual catalog walkthrough.
        </p>
      </section>

      {/* Contact Grid details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Direct Coordinates & Hours */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-dark">Get in Touch</h2>
            <p className="text-sm text-dark/70 leading-relaxed font-light">
              Our showroom consultants are available to assist you in selecting thicknesses, matching wood grains, and placing orders.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-dark/5 shadow-md space-y-6">
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-mono tracking-widest text-dark/50 font-bold block">Showroom Address</span>
                <p className="text-sm text-dark/80 font-medium leading-relaxed">
                  Shah Industries Building, NH44 Bypass Road, Srinagar, Jammu & Kashmir, 190001
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-mono tracking-widest text-dark/50 font-bold block">Phone Numbers</span>
                <p className="text-sm text-dark/80 font-medium">
                  +91 194 244 5566 <br />
                  +91 94190 12345 (Sales Desk)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-mono tracking-widest text-dark/50 font-bold block">Email Inbox</span>
                <a href="mailto:info@shahindustries.in" className="text-sm text-primary hover:text-accent font-medium transition-colors">
                  info@shahindustries.in
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-mono tracking-widest text-dark/50 font-bold block">Business Hours</span>
                <p className="text-xs text-dark/70 leading-relaxed font-mono">
                  Monday - Saturday: 10:00 AM - 7:00 PM <br />
                  Sunday: Closed
                </p>
              </div>
            </div>

          </div>

          {/* Quick WhatsApp Float trigger */}
          <div className="p-6 bg-primary/5 border border-primary/10 rounded-2xl flex items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-dark">Need an instant response?</h4>
              <p className="text-xs text-dark/60">Chat directly with a sales executive.</p>
            </div>
            <a 
              href="https://wa.me/911941234567?text=Hello%20Shah%20Industries,%20I%20have%20an%20interior%20material%20requirement."
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-md shrink-0"
            >
              <MessageSquare className="w-4 h-4 fill-black" /> WhatsApp Chat
            </a>
          </div>
        </div>

        {/* Right Column: Lead Form */}
        <div className="lg:col-span-7">
          <LeadForm />
        </div>

      </div>

      {/* Google Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="text-center mb-8">
          <span className="text-[10px] uppercase font-mono tracking-widest text-dark/50 font-bold block">Showroom Location Map</span>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-dark mt-1">Visit Our Material Gallery</h3>
        </div>
        <div className="w-full h-96 rounded-3xl overflow-hidden border border-dark/5 shadow-lg bg-white">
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
