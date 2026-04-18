"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // On home page, use transparent-to-solid transition. 
  // On other pages (like /blog), keep it solid for visibility.
  const isHome = pathname === '/';
  const shouldShowSolid = !isHome || isScrolled;

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${shouldShowSolid ? 'bg-white/95 backdrop-blur-lg border-b border-zinc-200 py-3 shadow-md' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className={`p-2 rounded-lg transition-colors ${shouldShowSolid ? 'bg-primary text-white' : 'bg-white text-primary'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
            <span className={`text-2xl font-black tracking-tighter ${shouldShowSolid ? 'text-zinc-950' : 'text-white'}`}>
              AHLIKUNCI KUPANG INDOGRAPH<span className={`${shouldShowSolid ? 'text-primary' : 'text-zinc-200'}`}>.</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-bold">
            <Link href="/#services" className={`${shouldShowSolid ? 'text-zinc-600 hover:text-primary' : 'text-zinc-200 hover:text-white'} transition-colors`}>Layanan</Link>
            <Link href="/#location" className={`${shouldShowSolid ? 'text-zinc-600 hover:text-primary' : 'text-zinc-200 hover:text-white'} transition-colors`}>Lokasi</Link>
            <Link href="/#faq" className={`${shouldShowSolid ? 'text-zinc-600 hover:text-primary' : 'text-zinc-200 hover:text-white'} transition-colors`}>FAQ</Link>
            <Link href="/blog" className={`${shouldShowSolid ? 'text-zinc-600 hover:text-primary' : 'text-zinc-200 hover:text-white'} transition-colors`}>Blog</Link>
            <a href="https://wa.me/6281339424336" target="_blank" rel="noopener noreferrer" className="btn-accent">
              Hubungi Sekarang
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 ${shouldShowSolid ? 'text-zinc-900' : 'text-white'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div className={`fixed inset-x-0 top-[70px] z-40 bg-zinc-950 border-b border-zinc-800 transition-all duration-300 transform origin-top md:hidden ${isMobileMenuOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'}`}>
        <div className="flex flex-col px-6 py-8 space-y-6 text-center">
          <Link href="/#services" onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:text-primary text-xl font-bold">Layanan</Link>
          <Link href="/#location" onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:text-primary text-xl font-bold">Lokasi</Link>
          <Link href="/#faq" onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:text-primary text-xl font-bold">FAQ</Link>
          <Link href="/blog" onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:text-primary text-xl font-bold">Blog</Link>
          <div className="pt-4 border-t border-zinc-800">
            <a href="https://wa.me/6281339424336" target="_blank" rel="noopener noreferrer" className="btn-accent w-full text-base">
              Hubungi Sekarang
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
