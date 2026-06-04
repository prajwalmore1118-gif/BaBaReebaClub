'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 font-antipoda font-light"
        style={{ opacity: 1, transform: 'none' }}>
        
        <nav className="flex items-center justify-between max-w-7xl mx-auto">
          <Link href="/">
            <div className="relative h-8 md:h-14 w-auto cursor-pointer">
              <img
                src="https://www.babareeba.club/assets/logo-Bybhg_qO.png"
                alt="Babareeba Logo"
                className="h-14 md:h-16 object-contain"
                style={{ opacity: 1 }} />
              
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <div
              className={`menu-icon cursor-pointer ${menuOpen ? 'cross' : ''} ${menuOpen ? 'active' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}>
              
              {!menuOpen &&
              <>
                  <div className="square"></div>
                  <div className="square"></div>
                  <div className="square"></div>
                  <div className="square"></div>
                </>
              }
            </div>
          </div>
        </nav>
      </header>
      {/* Full screen menu overlay */}
      {menuOpen &&
      <div className="fixed inset-0 z-40 bg-black/95 flex flex-col items-center justify-center">
          <nav className="flex flex-col items-center gap-8">
            {['Home', 'Menu', 'Gallery', 'Career', 'Contact']?.map((item) =>
          <Link
            key={item}
            href={item === 'Home' ? '/' : `/${item?.toLowerCase()}`}
            className="font-display text-5xl md:text-7xl text-white hover:text-amber-400 transition-colors duration-300 tracking-widest uppercase"
            onClick={() => setMenuOpen(false)}>
            
                {item}
              </Link>
          )}
          </nav>
        </div>
      }
    </>);

}