import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Layers, User } from 'lucide-react';
import InteractiveVisualizer from './InteractiveVisualizer';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showAR, setShowAR] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Applications', path: '/applications' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-40 bg-cream/80 backdrop-blur-md border-b border-dark/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex flex-col select-none">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-primary uppercase leading-tight">
                Shah <span className="text-accent">Industries</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-dark/60 font-semibold">
                Kashmir • Premium Materials
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-xs font-semibold uppercase tracking-wider transition-colors hover:text-accent ${
                      isActive ? 'text-primary border-b-2 border-primary pb-1' : 'text-dark/70'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={() => setShowAR(true)}
                className="py-2.5 px-5 rounded-full bg-primary hover:bg-primary/95 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 border border-accent/20 transition-all shadow-md btn-premium"
              >
                <Layers className="w-3.5 h-3.5" /> View In My Room
              </button>
              
              <Link
                to="/admin"
                className={`p-2.5 rounded-full border border-dark/15 text-dark/70 hover:text-accent hover:border-accent transition-all ${
                  location.pathname.startsWith('/admin') ? 'bg-primary/5 border-primary/20 text-primary' : ''
                }`}
                title="Admin Dashboard"
              >
                <User className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex lg:hidden items-center gap-3">
              <button
                onClick={() => setShowAR(true)}
                className="p-2 rounded-full bg-primary text-white hover:bg-primary/95 transition-all shadow-md"
                title="AR Visualizer"
              >
                <Layers className="w-4 h-4" />
              </button>
              <Link
                to="/admin"
                className="p-2 rounded-full border border-dark/15 text-dark/70 hover:text-accent hover:border-accent transition-all"
                title="Admin Dashboard"
              >
                <User className="w-4 h-4" />
              </Link>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-md text-dark hover:text-primary focus:outline-none"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden bg-cream border-b border-dark/5 ${
            isOpen ? 'max-h-96 opacity-100 py-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-4 space-y-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `block py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${
                    isActive ? 'text-primary pl-2 border-l-4 border-primary' : 'text-dark/70 hover:text-primary'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="pt-2">
              <button
                onClick={() => {
                  setIsOpen(false);
                  setShowAR(true);
                }}
                className="w-full py-3 px-4 rounded-lg bg-primary hover:bg-primary/95 text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 border border-accent/20 transition-all"
              >
                <Layers className="w-4 h-4" /> View In My Room
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer to push content down */}
      <div className="h-20" />

      {/* AR visualizer modal overlay */}
      {showAR && (
        <InteractiveVisualizer onClose={() => setShowAR(false)} />
      )}
    </>
  );
}
