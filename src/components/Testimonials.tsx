'use client';
import React, { useEffect, useRef, useState } from 'react';

const cocktails = [
{
  name: 'Matcha Mirage',
  desc: 'A vibrant, sous-vide infusion of earthy tea and bright berry sweetness with a crisp, balanced finish.',
  img: 'https://www.babareeba.club/assets/1-DL1gWdqW.png'
},
{
  name: 'Roots & Fire',
  desc: 'A sophisticated, clarified take on earthy roots and bright orchard spice.',
  img: 'https://www.babareeba.club/assets/2-CTWgW1OZ.png'
},
{
  name: 'Moonlight Betel',
  desc: 'A botanical spectacle of aromatic herbs and floral sweetness that transforms in color right before your eyes.',
  img: 'https://www.babareeba.club/assets/3-BwABNt_l.png'
},
{
  name: "It\'s Not a Picante",
  desc: 'A high-energy fusion of tropical sweetness and citrus, finishing with a sharp, double-hit of heat.',
  img: 'https://www.babareeba.club/assets/4-DJFncUz_.png'
},
{
  name: 'Chikoo Chiller',
  desc: 'A silky, sous-vide infusion of malted tropical sweetness and warm spice, sharpened with a crisp orchard bite.',
  img: 'https://www.babareeba.club/assets/5-BpdXL7YC.png'
},
{
  name: 'Forbidden Tropic',
  desc: 'A complex, milk-clarified masterpiece balancing sharp tropical tang with a smooth, savory herbal finish.',
  img: 'https://www.babareeba.club/assets/6-BNdmjwdK.png'
},
{
  name: 'Clear Libre',
  desc: 'An effervescent, CO₂-charged treat blending creamy nut butter and nostalgic cola with a sparkling vanilla finish.',
  img: 'https://www.babareeba.club/assets/7-CVPEdtwH.png'
},
{
  name: 'Cold Ritual',
  desc: 'A refreshing yet indulgent fusion of bold coffee and creamy nut butter, lightened with a crisp tropical finish.',
  img: 'https://www.babareeba.club/assets/8-DG4LWGSW.png'
},
{
  name: 'Berry & Bean',
  desc: 'A mesmerizing tableside transformation where floral rose and numbing spice meet a vibrant, shifting spectrum of color.',
  img: 'https://www.babareeba.club/assets/9-3agNAuxN.png'
},
{
  name: 'Passion Eletion',
  desc: 'A crystal-clear voyage through exotic warming spices and tropical tang, refined with a lush, velvety mouthfeel.',
  img: 'https://www.babareeba.club/assets/10-DQ-gcq3o.png'
},
{
  name: 'Forest Nector',
  desc: 'A translucent, wood-smoked elixir where cooling melon and anise notes meet a silky, coconut-washed finish.',
  img: 'https://www.babareeba.club/assets/11-BSKGjiXZ.png'
},
{
  name: 'Lucent Heat',
  desc: 'A bold, high-contrast blend of tropical fruit and savory forest depth, topped with a luxurious, velvety cloud.',
  img: 'https://www.babareeba.club/assets/12-BpAzlXoo.png'
},
{
  name: 'Blush Cloud',
  desc: 'A decadent, dessert-inspired indulgence layering silky, savory notes under a light and airy cloud of sun-ripened berries.',
  img: 'https://www.babareeba.club/assets/13-DhtvfIRB.png'
},
{
  name: 'Aperol Slush',
  desc: 'A frozen, slush-style celebration of citrus and bubbles; the ultimate bittersweet cooling escape.',
  img: 'https://www.babareeba.club/assets/14-BBjDvnTt.png'
},
{
  name: 'Nitro Espresso Martini',
  desc: 'A sharp, elevated classic where bold roasted depth meets a hint of salt to unlock the ultimate dark chocolate notes.',
  img: 'https://www.babareeba.club/assets/15-CTFoQ50X.png'
},
{
  name: "Reeba\'s Hot Toddy",
  desc: 'A rich, soul-warming blend of dark spirits and aromatic tea, balanced by honeyed sweetness and a bright citrus finish.',
  img: 'https://www.babareeba.club/assets/16-CYWSOGKn.png'
}];


export default function SignatureCrafts() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const [scrollX, setScrollX] = useState(0);
  const [progressScale, setProgressScale] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef?.current) return;
      const rect = sectionRef?.current?.getBoundingClientRect();
      const sectionHeight = sectionRef?.current?.offsetHeight;
      const viewportHeight = window.innerHeight;
      const scrolled = -rect?.top;
      const totalScrollable = sectionHeight - viewportHeight;
      const progress = Math.max(0, Math.min(1, scrolled / totalScrollable));

      if (trackRef?.current) {
        const trackWidth = trackRef?.current?.scrollWidth;
        const maxScroll = trackWidth - window.innerWidth;
        const newScrollX = progress * maxScroll;
        setScrollX(newScrollX);
      }

      setProgressScale(progress);

      // Animate title and subtitle
      if (titleRef?.current && progress > 0) {
        titleRef.current.style.opacity = '1';
        titleRef.current.style.transform = 'translateY(0)';
      }
      if (subtitleRef?.current && progress > 0.02) {
        subtitleRef.current.style.opacity = '1';
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative noise-overlay"
      style={{ height: '400vh', backgroundColor: '#280d0f' }}>
      
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8 md:mb-12 z-10 w-full">
          <h2
            ref={titleRef}
            className="text-section-title text-white text-center mb-4"
            style={{ opacity: 0, transform: 'translateY(50px)', transition: 'all 0.6s ease' }}>
            
            SIGNATURE CRAFTS
          </h2>
          <p
            ref={subtitleRef}
            className="text-white/60 text-center max-w-xl mx-auto font-antipoda"
            style={{ opacity: 0, transition: 'opacity 0.6s ease' }}>
            
            Each pour tells a story. Discover our handcrafted cocktail selection.
          </p>
        </div>

        <div
          ref={trackRef}
          className="flex gap-6 md:gap-8 px-6 md:px-12 w-max items-start"
          style={{ transform: `translateX(-${scrollX}px)`, transition: 'transform 0.1s linear' }}>
          
          {cocktails?.map((cocktail, i) =>
          <div
            key={cocktail?.name}
            className="group relative flex-shrink-0 flex flex-col items-center"
            style={{
              width: 'min(75vw, 320px)',
              opacity: progressScale > 0.02 ? 1 : 0,
              transform: progressScale > 0.02 ? 'scale(1)' : 'scale(0.9)',
              transition: `all 0.5s ease ${i * 0.03}s`
            }}>
            
              <div className="relative overflow-hidden bg-transparent transition-all duration-500 rounded-full">
                <div className="relative aspect-square overflow-hidden flex items-center justify-center" style={{ height: 'min(40vh, 20rem)' }}>
                  <img
                  src={cocktail?.img}
                  alt={cocktail?.name}
                  className="w-full h-full object-contain" />
                
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
                </div>
              </div>
              <div className="mt-6 text-center max-w-[90%]">
                <h3 className="font-display text-xl md:text-2xl uppercase tracking-widest text-white mb-3 group-hover:text-amber-400 transition-colors duration-300 drop-shadow-lg">
                  {cocktail?.name}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed cocktail-desc">
                  {cocktail?.desc}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Progress bar */}
        <div className="flex justify-center mt-8 md:mt-10 w-full">
          <div className="w-32 md:w-48 h-0.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-500 origin-left rounded-full"
              style={{ transform: `scaleX(${progressScale})`, transition: 'transform 0.1s linear' }} />
            
          </div>
        </div>
      </div>
    </section>);

}