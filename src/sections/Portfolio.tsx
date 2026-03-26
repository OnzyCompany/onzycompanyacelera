import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NeoCard } from "@/src/components/NeoCard";
import { NeoButton } from "@/src/components/NeoButton";
import { ExternalLink } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "E-COMMERCE DE ALTO NÍVEL",
    desc: "Aumento de 40% na conversão com design focado em mobile.",
    image: "https://picsum.photos/seed/ecommerce/800/600",
    tags: ["E-commerce", "React", "GSAP"],
    variant: "white" as const,
    rotate: -1,
  },
  {
    title: "SISTEMA DE GESTÃO DE LEADS",
    desc: "Automação total de processos para imobiliária de luxo.",
    image: "https://picsum.photos/seed/system/800/600",
    tags: ["SaaS", "Node.js", "PostgreSQL"],
    variant: "purple" as const,
    rotate: 2,
  },
  {
    title: "BOT DE ATENDIMENTO COM IA",
    desc: "Redução de 70% no tempo de resposta do suporte.",
    image: "https://picsum.photos/seed/bot/800/600",
    tags: ["IA", "Python", "OpenAI"],
    variant: "lime" as const,
    rotate: -2,
  },
];

export const Portfolio = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".portfolio-card", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          end: "bottom 20%",
          toggleActions: "play reverse play reverse",
        },
        x: (i) => (i % 2 === 0 ? -50 : 50),
        opacity: 0,
        stagger: 0.3,
        duration: 1,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-32 px-4 bg-white relative overflow-hidden"
      id="portfolio"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 text-center">
          <h2 className="text-6xl md:text-8xl mb-4">
            PROJETOS <span className="text-purple">REAIS</span>
          </h2>
          <p className="text-xl md:text-2xl font-bold uppercase tracking-tighter mb-12">
            RESULTADOS QUE FALAM POR SI.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          {projects.map((p, i) => (
            <div key={i} className="portfolio-card flex flex-col">
              <NeoCard 
                variant={p.variant} 
                rotate={p.rotate}
                className="w-full h-full flex flex-col p-0 overflow-hidden"
              >
                <div className="relative h-64 overflow-hidden neo-border-b-4">
                  <img 
                    src={p.image} 
                    alt={p.title} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-black text-white p-2 neo-border">
                    <ExternalLink size={20} />
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.tags.map((t, j) => (
                      <span key={j} className="bg-black text-white px-3 py-1 text-xs font-display">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-3xl mb-4 leading-tight">{p.title}</h3>
                  <p className="font-bold opacity-80 text-lg">{p.desc}</p>
                </div>
              </NeoCard>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <NeoButton variant="purple" className="group">
            VER TODOS OS PROJETOS <ExternalLink className="inline-block ml-2 group-hover:rotate-45 transition-transform" size={20} />
          </NeoButton>
        </div>
      </div>
    </section>
  );
};
