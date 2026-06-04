'use client';
import React, { useEffect, useRef, useState } from 'react';

const portfolioImages = [
{ src: 'https://www.babareeba.club/assets/portfolio-2-B9bJUlp2.png', alt: 'Portfolio image 1' },
{ src: 'https://www.babareeba.club/assets/portfolio-3-nQa-6nt-.png', alt: 'Portfolio image 2' },
{ src: 'https://www.babareeba.club/assets/portfolio-5-BiZJQZAo.png', alt: 'Portfolio image 3' },
{ src: 'https://www.babareeba.club/assets/portfolio-6-CZBTzKit.png', alt: 'Portfolio image 4' },
{ src: 'https://www.babareeba.club/assets/portfolio-7-RRYbMGga.png', alt: 'Portfolio image 5' },
{ src: 'https://www.babareeba.club/assets/portfolio-8-_OF5oWFU.png', alt: 'Portfolio image 6' },
{ src: 'https://www.babareeba.club/assets/portfolio-9-vQTu5WP1.png', alt: 'Portfolio image 7' },
{ src: 'https://www.babareeba.club/assets/portfolio-10-Davww4zy.png', alt: 'Portfolio image 8' },
{ src: 'https://www.babareeba.club/assets/portfolio-13-BV4lPzH2.jpeg', alt: 'Portfolio image 9' },
{ src: 'https://www.babareeba.club/assets/portfolio-14-BegofFqj.jpeg', alt: 'Portfolio image 10' },
{ src: 'https://www.babareeba.club/assets/portfolio-15-B_G-D4qp.jpeg', alt: 'Portfolio image 11' },
{ src: 'https://www.babareeba.club/assets/portfolio-16-DcIR64pj.jpeg', alt: 'Portfolio image 12' }];


interface ImagePosition {
  x: number;
  y: number;
  angle: number;
  radius: number;
  visible: boolean;
  zIndex: number;
}

export default function PortfolioSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [imagePositions, setImagePositions] = useState<ImagePosition[]>(
    portfolioImages.map((_, i) => ({
      x: 0,
      y: 0,
      angle: i / portfolioImages.length * Math.PI * 2,
      radius: 220,
      visible: false,
      zIndex: 10 + i
    }))
  );
  const [scrollProgress, setScrollProgress] = useState(0);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = sectionRef.current.offsetHeight;
      const viewportHeight = window.innerHeight;
      const scrolled = -rect.top;
      const totalScrollable = sectionHeight - viewportHeight;
      const progress = Math.max(0, Math.min(1, scrolled / totalScrollable));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const radius = typeof window !== 'undefined' && window.innerWidth < 768 ? 140 : 220;
    const newPositions = portfolioImages.map((_, i) => {
      const baseAngle = i / portfolioImages.length * Math.PI * 2;
      const rotationOffset = scrollProgress * Math.PI * 4;
      const angle = baseAngle + rotationOffset;
      const spread = Math.min(scrollProgress * 3, 1);
      const x = Math.sin(angle) * radius * spread;
      const y = Math.cos(angle) * radius * spread;
      const visible = scrollProgress > 0.05;
      const scale = 0.3 + spread * 0.7;
      return {
        x,
        y,
        angle,
        radius,
        visible,
        zIndex: 10 + i,
        scale,
        opacity: visible ? Math.min(spread * 2, 1) : 0
      };
    });
    setImagePositions(newPositions as ImagePosition[]);
  }, [scrollProgress]);

  const dotAngles = [
  Math.PI / 2,
  Math.PI * 5 / 6,
  Math.PI / 6,
  Math.PI / 4,
  Math.PI * 3 / 4,
  Math.PI * 7 / 6,
  Math.PI / 2 + 0.01,
  Math.PI * 4 / 3,
  Math.PI / 8,
  Math.PI * 11 / 6,
  Math.PI * 3 / 2,
  Math.PI * 2 / 3];


  return (
    <div ref={sectionRef} className="scroll-section">
      <div className="sticky-container">
        {/* Circles */}
        <div
          className="portfolio-circle"
          style={{ width: '560px', height: '560px' }} />
        
        <div
          className="portfolio-circle"
          style={{ width: '500px', height: '500px' }} />
        
        <div
          className="portfolio-circle"
          style={{ width: '440px', height: '440px' }} />
        

        {/* Dots */}
        {dotAngles.map((angle, i) => {
          const r = i % 3 === 0 ? 260 : i % 3 === 1 ? 225 : 190;
          const x = Math.sin(angle) * r;
          const y = Math.cos(angle) * r;
          return (
            <div
              key={i}
              className="portfolio-dot"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`
              }} />);


        })}

        {/* Text */}
        <div className="text-white text-center font-antipoda font-extralight text-2xl md:text-4xl pointer-events-none z-10 relative">
          Good music. Great crowd. Perfect vibes.<br />
          Just a glimpse of what awaits you inside
        </div>

        {/* Portfolio images */}
        {portfolioImages.map((img, i) => {
          const pos = imagePositions[i] as any;
          return (
            <img
              key={i}
              src={img.src}
              alt={img.alt}
              className="absolute top-1/2 left-1/2 object-cover rounded-2xl pointer-events-none"
              style={{
                width: typeof window !== 'undefined' && window.innerWidth < 768 ? '140px' : '240px',
                height: typeof window !== 'undefined' && window.innerWidth < 768 ? '180px' : '310px',
                opacity: pos?.opacity ?? 0,
                transform: `translate(calc(-50% + ${pos?.x ?? 0}px), calc(-50% + ${pos?.y ?? 0}px)) scale(${pos?.scale ?? 0.3})`,
                zIndex: pos?.zIndex ?? 10 + i,
                boxShadow: '0 28px 70px rgba(0,0,0,0.65)',
                transition: 'opacity 0.3s ease'
              }} />);


        })}
      </div>
    </div>);

}