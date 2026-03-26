import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { NeoButton } from "@/src/components/NeoButton";
import { ArrowRight, Zap } from "lucide-react";
import { AuthModal } from "@/src/components/AuthModal";

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      tl.fromTo(
        leftRef.current,
        { x: -100, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "power4.out" }
      )
      .fromTo(
        rightRef.current,
        { x: 100, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "power4.out" },
        "-=0.8"
      )
      .fromTo(
        ".zero-ops-btn",
        { scale: 0, rotate: -180 },
        { scale: 1, rotate: 0, duration: 0.8, ease: "back.out(1.7)" },
        "-=0.5"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex flex-col md:flex-row items-stretch justify-center overflow-hidden grid-dots pt-20"
    >
      {/* Left Side: Text */}
      <div 
        ref={leftRef}
        className="flex-1 flex flex-col justify-center px-8 md:px-16 py-20 relative z-10"
      >
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 bg-black text-white px-4 py-1 neo-border mb-8 text-[10px] font-black uppercase tracking-widest">
            <Zap size={14} className="text-lime fill-lime" /> <a href="https://www.instagram.com/onzy.company/" target="_blank" rel="noopener noreferrer" className="hover:text-lime transition-colors">ONZY COMPANY</a> | TECNOLOGIA QUE GERA RECEITA
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl mb-8 leading-[0.85] text-black font-display italic">
            SITE NÃO <br />
            CONSTRÓI <br />
            <span className="bg-lime px-4 not-italic inline-block neo-border mt-2">PATRIMÔNIO.</span>
          </h1>
          
          <p className="text-lg md:text-xl font-bold mb-12 max-w-md uppercase tracking-tighter leading-tight opacity-80">
            Transformamos tráfego em receita real através de tecnologia. Criamos a infraestrutura digital que seu negócio precisa para escalar sem limites.
          </p>
          
          <div className="flex flex-wrap gap-6 items-center">
            <NeoButton 
              variant="lime" 
              className="group text-xl px-10 py-6"
              onClick={() => setIsModalOpen(true)}
            >
              INICIAR PROJETO →
            </NeoButton>
            
            <a href="#manifesto" className="font-display uppercase tracking-widest text-sm border-b-2 border-black hover:text-purple transition-colors">
              LER MANIFESTO →
            </a>
          </div>
        </div>
      </div>

      {/* Center Divider */}
      <div className="hidden md:block w-1 bg-black relative z-20" />

      {/* Right Side: Graphic */}
      <div 
        ref={rightRef}
        className="flex-1 relative flex items-center justify-center p-8 md:p-16 bg-white/50"
      >
        <div className="relative w-full max-w-lg">
          {/* Floating Zero Ops Button */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="zero-ops-btn absolute -left-12 top-1/2 -translate-y-1/2 z-30 w-24 h-24 rounded-full bg-purple text-white neo-border neo-shadow-hover flex flex-col items-center justify-center font-display text-xs leading-none transition-transform hover:scale-110"
          >
            <span className="text-lg">ZERO</span>
            <span>OPS</span>
          </button>

          {/* Main Image Container */}
          <div className="relative z-10 neo-border neo-shadow-purple bg-white p-4 rotate-2">
            <div className="bg-black text-white px-4 py-1 text-[8px] font-display flex justify-between items-center mb-2">
              <span>● DASHBOARD</span>
              <span className="bg-lime text-black px-2">★ OWNER</span>
            </div>
            <img 
              src="https://res.cloudinary.com/dd6t8slpb/image/upload/v1774489275/hero-creators_nv2wid.png" 
              alt="Hero Creators" 
              className="w-full h-auto neo-border"
              referrerPolicy="no-referrer"
            />
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="bg-black text-white p-4 neo-border text-center">
                <div className="text-[8px] opacity-60 mb-1">VENDAS</div>
                <div className="text-xl font-display text-lime">R$ 145k</div>
              </div>
              <div className="bg-lime text-black p-4 neo-border text-center">
                <div className="text-[8px] opacity-60 mb-1">MARGEM</div>
                <div className="text-xl font-display">90%</div>
              </div>
            </div>
          </div>

          {/* Decorative background shapes */}
          <div className="absolute -inset-4 bg-purple/20 -rotate-3 -z-10 neo-border" />
          <div className="absolute -inset-8 bg-lime/20 rotate-1 -z-20 neo-border" />
        </div>
      </div>

      <AuthModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};
