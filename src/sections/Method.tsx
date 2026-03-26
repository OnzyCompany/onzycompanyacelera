import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NeoCard } from "@/src/components/NeoCard";

gsap.registerPlugin(ScrollTrigger);

const phases = [
  {
    id: "PHASE_01",
    title: "DIAGNÓSTICO",
    desc: "Analisamos seu negócio, tráfego e gargalos. Onde está o dinheiro que você está perdendo?",
    variant: "white" as const,
    rotate: -1,
  },
  {
    id: "PHASE_02",
    title: "CONSTRUÇÃO",
    desc: "Criamos sistema, site ou produto digital sob medida. Tecnologia de ponta com foco em conversão.",
    variant: "purple" as const,
    rotate: 2,
  },
  {
    id: "PHASE_03",
    title: "ESCALA",
    desc: "Automatizamos e otimizamos para crescimento contínuo. Sua máquina de vendas rodando 24/7.",
    variant: "lime" as const,
    rotate: -2,
  },
];

export const Method = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".phase-card", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
        x: (i) => (i % 2 === 0 ? -100 : 100),
        opacity: 0,
        stagger: 0.3,
        duration: 1,
        ease: "power4.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-32 px-4 bg-black text-white relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10 grid-dots" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-24 text-center">
          <h2 className="text-6xl md:text-8xl mb-4 text-lime">
            MÉTODO <span className="text-white">ONZY</span>
          </h2>
          <p className="text-xl md:text-2xl font-bold uppercase tracking-widest">
            O LABORATÓRIO DE CRESCIMENTO
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {phases.map((p, i) => (
            <div key={i} className="phase-card flex flex-col items-center">
              <div className="mb-8 text-8xl font-display text-purple/20 absolute -top-10 -left-10 pointer-events-none">
                0{i + 1}
              </div>
              <NeoCard 
                variant={p.variant} 
                rotate={p.rotate}
                className="w-full h-full flex flex-col justify-between"
              >
                <div className="mb-8">
                  <span className="bg-black text-white px-4 py-2 text-sm font-display mb-4 inline-block">
                    {p.id}
                  </span>
                  <h3 className="text-4xl mb-6">{p.title}</h3>
                  <p className="text-lg font-bold leading-relaxed">{p.desc}</p>
                </div>
                <div className="h-1 w-full bg-black/20 neo-border mt-8" />
              </NeoCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
