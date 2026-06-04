'use client';
import React, { useEffect, useRef } from 'react';

export default function HeroSection() {
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const vinylRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    let angle = 0;
    let vinylAngle = 0;
    const animateScroll = () => {
      angle += 0.5;
      vinylAngle += 0.3;
      if (scrollIndicatorRef?.current) {
        scrollIndicatorRef.current.style.transform = `rotate(${angle}deg)`;
      }
      if (vinylRef?.current) {
        vinylRef.current.style.transform = `rotate(${vinylAngle}deg)`;
      }
      requestAnimationFrame(animateScroll);
    };
    const raf = requestAnimationFrame(animateScroll);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="relative w-full min-h-screen bg-black flex flex-col items-center justify-center overflow-hidden">
      {/* Background video */}
      <video
        src="https://www.babareeba.club/assets/Untitled%20design%20(9)-BgAm71Dn.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ transform: 'none' }} />
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Logo center top */}
      <div
        className="relative z-20 mb-28 -mt-52 md:mb-24 group cursor-pointer"
        style={{ opacity: 1, transform: 'none' }}>
        
        <div className="relative w-24 h-24 md:w-32 md:h-32">
          <img
            src="https://www.babareeba.club/assets/logo-Bybhg_qO.png"
            alt="Logo Border"
            className="absolute inset-0 w-full h-[200px] object-contain transition-opacity duration-300 ease-in-out opacity-100 group-hover:opacity-0" />
          
          <img
            src="https://www.babareeba.club/assets/logo-2-CscfchMz.png"
            alt="Logo Color"
            className="absolute inset-0 w-full h-[200px] object-contain transition-opacity duration-300 ease-in-out opacity-0 group-hover:opacity-100" />
          
        </div>
      </div>

      {/* Title image */}
      <div
        className="relative z-20 w-full px-4 flex justify-center"
        style={{ opacity: 1, transform: 'none' }}>
        
        <img
          src="https://www.babareeba.club/assets/BABA%20REEBA%20(2)-D5F2eb3D.png"
          alt="BA BA REEBA Title"
          className="w-full max-w-[95%] md:max-w-[90vw] object-contain h-auto drop-shadow-2xl" />
        
      </div>

      {/* Subtitle */}
      <p
        className="absolute text-center text-white/90 font-antipoda font-extralight text-[13px] md:text-[19px] bottom-32 md:bottom-12 px-6 tracking-wider mb-24"
        style={{ opacity: 1, transform: 'none' }}>
        
        THIS IS FOOD THAT MOVES YOU <br /> TO TASTE, TO TAP, TO TUNE IN
      </p>

      {/* Vinyl / music button - bottom left */}
      <div className="absolute bottom-6 left-6 md:left-10 z-30 mb-16">
        <button
          className="relative w-[70px] h-[70px] md:w-[90px] md:h-[90px] rounded-full overflow-hidden flex items-center justify-center shadow-2xl shadow-white/10"
          tabIndex={0}
          style={{ opacity: 1, transform: 'none' }}>
          
          <img
            ref={vinylRef}
            src="https://www.babareeba.club/assets/Play%20the%20music%20(1)-Bnb6b9sd.png"
            className="w-full h-full object-cover rounded-full absolute inset-0"
            alt="Play music" />
          
        </button>
      </div>

      {/* Scroll indicator - bottom right */}
      <div className="absolute bottom-6 right-6 md:right-10 z-30 mb-16">
        <div className="relative w-20 h-20 md:w-24 md:h-24 flex items-center justify-center cursor-pointer opacity-80 hover:opacity-100 transition-opacity">
          <div
            ref={scrollIndicatorRef}
            className="absolute inset-0 w-full h-full">
            
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <defs>
                <path
                  id="curve"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                
              </defs>
              <text className="text-[8.5px] font-bold font-mono tracking-[0.16em] fill-white uppercase">
                <textPath href="#curve" startOffset="0%" dominantBaseline="middle">
                  SCROLL • DISCOVER • SCROLL • EXPLORE •
                </textPath>
              </text>
            </svg>
          </div>
          <div className="text-white relative z-10 flex items-center justify-center">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round">
              
              <path d="M7 13l5 5 5-5M12 6v11" />
            </svg>
          </div>
        </div>
      </div>
    </section>);

}