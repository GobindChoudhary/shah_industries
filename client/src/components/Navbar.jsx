import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Home } from 'lucide-react';

const navLinks = [
  { name: 'Overview', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleLinkClick = () => setIsOpen(false);

  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-50 bg-transparent">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="select-none group">
              <span className="font-mono text-sm font-bold tracking-[0.25em] text-white uppercase">
                SHAH <span className="text-white/60">INDUSTRIES</span>
              </span>
            </Link>

            {/* Desktop Nav — right side */}
            <div className="hidden lg:flex items-center gap-1.5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `pill-chip ${isActive ? 'pill-chip-active' : 'text-white/50 hover:text-white'}`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Mobile Toggle */}
            <div className="flex lg:hidden items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-md text-white/60 hover:text-white transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
            isOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-dark border-t border-white/5 px-4 py-6 space-y-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `block py-3 px-4 rounded-lg text-[12px] font-mono font-medium uppercase tracking-[0.15em] transition-all ${
                    isActive
                      ? 'text-white bg-white/5 border-l-2 border-white/30'
                      : 'text-white/50 hover:text-white'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-white/5 space-y-2">
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div className="h-16" />
    </>
  );
}
