'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function Footer() {
  const logoRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const copyrightRef = useRef<HTMLParagraphElement>(null);
  const designedRef = useRef<HTMLParagraphElement>(null);
  const policyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const refs = [
    logoRef,
    navRef,
    linksRef,
    socialRef,
    dividerRef,
    copyrightRef,
    designedRef,
    policyRef];


    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              (entry.target as HTMLElement).style.opacity = '1';
              (entry.target as HTMLElement).style.transform = 'none';
            }, idx * 80);
          }
        });
      },
      { threshold: 0.1 }
    );

    refs.forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <footer className="relative py-24 overflow-hidden font-antipoda font-light">
      <div className="absolute inset-0 bg-black opacity-5 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 z-10">
        {/* Logo + Title */}
        <div
          ref={logoRef}
          className="text-center mb-20 flex flex-col items-center gap-4 group"
          style={{ opacity: 0, transform: 'scale(0.9)', transition: 'all 0.6s ease' }}>
          
          <div className="relative w-12 sm:w-14 md:w-20 lg:w-32 mb-6">
            <img
              src="https://www.babareeba.club/assets/logo-Bybhg_qO.png"
              alt="Ba Ba Reeba Logo"
              className="w-full transition-opacity duration-200 group-hover:opacity-0" />
            
            <img
              src="https://www.babareeba.club/assets/logo-2-CscfchMz.png"
              alt="Ba Ba Reeba Hover Logo"
              className="absolute inset-0 w-full opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            
          </div>
          <img
            src="https://www.babareeba.club/assets/BABA%20REEBA%20(2)-D5F2eb3D.png"
            alt="BABA REEBA"
            className="w-[90%] md:w-[70%] h-auto object-contain drop-shadow-lg" />
          
        </div>

        {/* Nav links */}
        <nav
          ref={navRef}
          className="flex flex-wrap justify-center gap-x-7 gap-y-4 mb-10 md:flex-nowrap md:gap-16"
          style={{ opacity: 0, transition: 'opacity 0.6s ease' }}>
          
          {['Home', 'Menu', 'Gallery', 'Career'].map((item) =>
          <Link
            key={item}
            href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
            className="font-antipoda font-light text-base md:text-lg tracking-widest text-white/60 hover:text-white transition-colors duration-300 uppercase">
            
              {item}
            </Link>
          )}
        </nav>

        {/* Contact + Reservation */}
        <div
          ref={linksRef}
          className="flex justify-center gap-12 mb-12"
          style={{ opacity: 0, transition: 'opacity 0.6s ease' }}>
          
          <Link
            href="/contact"
            className="font-antipoda font-light text-lg tracking-widest uppercase text-white/60 hover:text-white transition-colors duration-300">
            
            Contact
          </Link>
          <button className="font-antipoda font-light text-lg tracking-widest uppercase text-white/60 hover:text-white transition-colors duration-300 focus:outline-none">
            Reservation
          </button>
        </div>

        {/* Social icons */}
        <div
          ref={socialRef}
          className="flex justify-center gap-6 mb-14"
          style={{ opacity: 0, transition: 'opacity 0.6s ease' }}>
          
          <a
            href="https://www.instagram.com/babareeba.pune?igsh=MWFqc2l1aWhxNHU4Yg=="
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-all duration-300">
            
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round">
              
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
          <a
            href="https://wa.me/917219694001"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-all duration-300">
            
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg">
              
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
          </a>
        </div>

        {/* Divider */}
        <div
          ref={dividerRef}
          className="border-t border-white/30 mb-10"
          style={{ opacity: 0, transition: 'opacity 0.6s ease' }} />
        

        {/* Copyright */}
        <p
          ref={copyrightRef}
          className="text-sm text-white/60 tracking-wider text-center mb-4 font-antipoda font-light"
          style={{ opacity: 0, transition: 'opacity 0.6s ease' }}>
          
          &copy; 2026 BA BA REEBA. ALL RIGHTS RESERVED.
        </p>

        {/* Designed by */}
        <p
          ref={designedRef}
          className="text-sm text-white/60 tracking-wider text-center mb-8 font-antipoda font-light"
          style={{ opacity: 0, transition: 'opacity 0.6s ease' }}>
          
          Designed by{' '}
          <a
            href="https://www.pawartechnologyservices.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-white transition-colors duration-200 font-medium underline">
            
            PTS
          </a>
        </p>

        {/* Policy links */}
        <div
          ref={policyRef}
          className="flex flex-wrap justify-center gap-6 md:gap-10"
          style={{ opacity: 0, transition: 'opacity 0.6s ease' }}>
          
          <Link
            href="/privacy"
            className="text-sm text-white/60 hover:text-white transition-colors duration-300 uppercase tracking-wider font-antipoda font-light">
            
            Privacy &amp; Policy
          </Link>
          <Link
            href="/terms"
            className="text-sm text-white/60 hover:text-white transition-colors duration-300 uppercase tracking-wider font-antipoda font-light">
            
            Terms Of Services
          </Link>
        </div>
      </div>
    </footer>);

}