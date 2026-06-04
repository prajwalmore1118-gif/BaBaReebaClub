'use client';
import React, { useEffect, useRef } from 'react';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100');
            entry.target.classList.remove('opacity-0');
            (entry.target as HTMLElement).style.opacity = '1';
            (entry.target as HTMLElement).style.transform = 'none';
          }
        });
      },
      { threshold: 0.1 }
    );

    if (leftColRef.current) observer.observe(leftColRef.current);
    if (rightColRef.current) observer.observe(rightColRef.current);
    if (centerRef.current) observer.observe(centerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen pt-8 pb-20 md:pt-16 md:pb-32 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-0">
        <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] gap-8 items-center">
          {/* Left column - images */}
          <div
            ref={leftColRef}
            className="relative hidden lg:flex flex-col items-center justify-center transition-all duration-700"
            style={{ opacity: 0, transform: 'translateX(-40px)' }}>
            
            <div className="relative">
              <div
                className="w-56 h-72 overflow-hidden border border-white/20 shadow-xl"
                style={{ transform: 'rotate(6deg)' }}>
                
                <img
                  src="https://www.babareeba.club/assets/about-left-BYj9N-z2.png"
                  className="w-full h-full object-cover"
                  alt="Interior view left" />
                
              </div>
              <div
                className="absolute -bottom-12 -right-8 w-44 h-56 overflow-hidden border border-white/20 shadow-xl"
                style={{ transform: 'rotate(-8deg)' }}>
                
                <img
                  src="https://www.babareeba.club/assets/about-right-C6fAZqk-.png"
                  className="w-full h-full object-cover"
                  alt="Interior view right" />
                
              </div>
            </div>
          </div>

          {/* Center content */}
          <div
            ref={centerRef}
            className="text-center px-4 transition-all duration-700"
            style={{ opacity: 0 }}>
            
            <div className="flex justify-center mb-5">
              <img
                src="https://www.babareeba.club/assets/logo-Bybhg_qO.png"
                className="h-16 md:h-28 object-contain"
                alt="Ba Ba Reeba Logo" />
              
            </div>
            <h2 className="text-3xl md:text-5xl font-the-seasons font-normal tracking-tight text-white mb-6">
              BA BA REEBA
            </h2>
            <p className="text-lg md:text-2xl font-antipoda font-light text-white/90 mb-8 leading-relaxed tracking-wide">
              isn&apos;t just a bar, it&apos;s a vault for those<br />
              who live with intention.
            </p>
            <p className="text-white/60 leading-relaxed mb-10 max-w-xl mx-auto text-sm md:text-base font-antipoda font-light tracking-wide">
              Every pour, every playlist, every piece of worn-in furniture is chosen with care. We&apos;re not about the noise or the rush we&apos;re about presence. The kind that lingers in a well-crafted drink, a meaningful pause, or a late-night conversation that stays with you.
            </p>
            <button className="px-6 py-3 border border-amber-600/70 text-amber-600 hover:bg-amber-600 hover:text-white transition-colors duration-300 font-antipoda font-light tracking-widest uppercase text-sm">
              Curious about us?
            </button>
          </div>

          {/* Right column - images */}
          <div
            ref={rightColRef}
            className="relative hidden lg:flex flex-col items-center justify-center transition-all duration-700"
            style={{ opacity: 0, transform: 'translateX(40px)' }}>
            
            <div className="relative">
              <div
                className="w-56 h-72 overflow-hidden border border-white/20 shadow-xl"
                style={{ transform: 'rotate(-6deg)' }}>
                
                <img
                  src="https://www.babareeba.club/assets/about-right-C6fAZqk-.png"
                  className="w-full h-full object-cover"
                  alt="Interior detail" />
                
              </div>
              <div
                className="absolute -bottom-12 -left-8 w-44 h-56 overflow-hidden border border-white/20 shadow-xl"
                style={{ transform: 'rotate(8deg)' }}>
                
                <img
                  src="https://www.babareeba.club/assets/about-left-BYj9N-z2.png"
                  className="w-full h-full object-cover"
                  alt="Interior detail" />
                
              </div>
            </div>
          </div>
        </div>

        {/* Mobile images */}
        <div className="flex lg:hidden justify-center gap-4 mt-12">
          <div
            className="w-36 h-48 overflow-hidden border border-white/20 shadow-xl"
            style={{ transform: 'rotate(4deg)' }}>
            
            <img
              src="https://www.babareeba.club/assets/about-left-BYj9N-z2.png"
              className="w-full h-full object-cover"
              alt="Interior view" />
            
          </div>
          <div
            className="w-36 h-48 overflow-hidden border border-white/20 shadow-xl -mt-4"
            style={{ transform: 'rotate(-4deg)' }}>
            
            <img
              src="https://www.babareeba.club/assets/about-right-C6fAZqk-.png"
              className="w-full h-full object-cover"
              alt="Interior view" />
            
          </div>
        </div>
      </div>
    </section>);

}