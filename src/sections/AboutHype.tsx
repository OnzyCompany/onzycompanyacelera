import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/src/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const ProductIcon = ({ className = "" }) => (
  <svg
    className={className}
    viewBox="0 0 42 42"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle
      cx="21"
      cy="21"
      r="17"
      fill="white"
      stroke="white"
      strokeWidth="2"
    />
    <path
      d="M14 21H28M21 14V28"
      stroke="#ccff00"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

const TechIcon = ({ className = "" }) => (
  <svg
    className={className}
    viewBox="0 0 43 43"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="4"
      y="4"
      width="35"
      height="35"
      rx="2"
      fill="white"
      stroke="white"
      strokeWidth="2"
    />
    <path
      d="M13 21L19 27L30 16"
      stroke="#6600ff"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M21 10V14M21 28V32M10 21H14M28 21H32"
      stroke="#6600ff"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const FunnelIcon = ({ className = "" }) => (
  <svg
    className={className}
    viewBox="0 0 43 43"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="4"
      y="4"
      width="35"
      height="35"
      rx="2"
      fill="white"
      stroke="white"
      strokeWidth="2"
    />
    <path
      d="M10 21.5L18 29.5L33 14.5"
      stroke="#6600ff"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const cards = [
  {
    id: "01",
    title: "PRODUTO",
    description: "Analisamos sua audiência e criamos o que vende. Do design à logística (Físico ou Digital).",
    Icon: ProductIcon,
  },
  {
    id: "02",
    title: "TECNOLOGIA",
    description: "Checkout próprio, área de membros e automação. Nada de ferramentas quebradas.",
    Icon: TechIcon,
  },
  {
    id: "03",
    title: "FUNIL",
    description: "Copywriting, tráfego e upsell. Transformamos views em cash no piloto automático.",
    Icon: FunnelIcon,
  },
];

export const AboutHype = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hype-title", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      });

      gsap.from(".hype-card", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
        },
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "back.out(1.7)",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-32 px-4 bg-[#f7f5f0] border-t-[6px] border-black relative overflow-hidden"
      id="about-hype"
    >
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10 pointer-events-none grid-dots" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-24">
          <div className="hype-title">
            <h2 className="text-6xl md:text-8xl font-display text-black leading-none mb-4 tracking-tighter">
              NÓS SOMOS
            </h2>
            <div className="inline-block bg-black p-4 neo-border shadow-[10px_10px_0px_#6600ff]">
              <h2 className="text-6xl md:text-8xl font-display text-white tracking-tighter">
                O HYPE.
              </h2>
            </div>
            
            <div className="mt-12 pl-8 border-l-[10px] border-black">
              <p className="text-xl md:text-2xl font-mono font-bold text-black uppercase leading-tight">
                ZERO OPERAÇÃO. VOCÊ CRIA CONTEÚDO.<br />
                A HYPECREATORZ ENTREGA O RESTO.
              </p>
            </div>
          </div>

          <div className="relative rotate-[-12deg] hidden lg:block">
            <div className="absolute inset-0 bg-purple blur-2xl opacity-40" />
            <div className="bg-purple neo-border p-8 shadow-[12px_12px_0px_#000000] text-center">
              <div className="mb-4 flex justify-center">
                <TechIcon className="w-12 h-12 text-white" />
              </div>
              <div className="text-2xl font-display text-white leading-tight">
                ZERO<br />OPERAÇÃO
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {cards.map((card) => (
            <div 
              key={card.id}
              className="hype-card group relative bg-white neo-border p-10 shadow-[10px_10px_0px_#000000] transition-transform hover:-translate-y-2"
            >
              <div className="w-20 h-20 bg-purple neo-border flex items-center justify-center mb-8 -rotate-3 shadow-[6px_6px_0px_#000000] group-hover:rotate-0 transition-transform">
                <card.Icon className="w-10 h-10" />
              </div>
              
              <h3 className="text-3xl font-display text-black mb-4 tracking-tighter">
                {card.title}
              </h3>
              
              <p className="text-lg font-mono font-bold text-black/80 leading-relaxed">
                {card.description}
              </p>

              <div className="absolute -right-4 -bottom-4 w-12 h-12 bg-black neo-border flex items-center justify-center">
                <span className="text-lime font-display text-xl">{card.id}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Bottom Border Decoration */}
      <div className="absolute bottom-0 left-0 w-full h-12 bg-black grid-stripes opacity-20" />
    </section>
  );
};
