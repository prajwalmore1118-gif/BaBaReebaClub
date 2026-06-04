'use client';
import React, { useEffect, useRef } from 'react';

const menuItems = [
  { label: 'Food', side: 'Food' },
  { label: 'Cocktails', side: 'Cocktails' },
  { label: 'Ambiance', side: 'Ambiance' },
];

export default function MenuCategories() {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = '1';
            (entry.target as HTMLElement).style.transform = 'translateY(0)';
          }
        });
      },
      { threshold: 0.1 }
    );

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-black text-white overflow-hidden">
      {menuItems.map((item, i) => (
        <div
          key={item.label}
          ref={(el) => { itemRefs.current[i] = el; }}
          className="relative group cursor-pointer border-t border-white/10"
          style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.6s ease' }}
        >
          <div
            className="absolute inset-0 bg-white pointer-events-none transition-opacity duration-300"
            style={{ opacity: 0 }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.opacity = '1';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.opacity = '0';
            }}
          />
          <div
            className="relative z-10 flex items-center justify-between py-10 px-8 md:px-14 group-hover:text-black transition-colors duration-300"
          >
            <span className="text-xs md:text-sm text-white/40 group-hover:text-black/40 w-28 md:w-36 transition-colors duration-300">
              {item.side}
            </span>
            <h3
              className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tight flex-1 text-center group-hover:text-black transition-colors duration-300"
            >
              {item.label}
            </h3>
            <span className="text-xs md:text-sm text-white/40 group-hover:text-black/40 w-28 md:w-36 text-right transition-colors duration-300">
              {item.side}
            </span>
          </div>
        </div>
      ))}
      <div className="border-t border-white/10" />
    </section>
  );
}
