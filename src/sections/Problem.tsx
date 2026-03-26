import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/src/lib/utils";
import { NeoCard } from "@/src/components/NeoCard";
import { AlertTriangle, TrendingDown, Users, ZapOff } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const problems = [
  {
    icon: <TrendingDown size={40} />,
    title: "SITE BONITO NÃO PAGA BOLETO",
    desc: "Design sem estratégia é apenas decoração cara. Se não converte, é prejuízo.",
    rotate: -2,
    variant: "white" as const,
  },
  {
    icon: <Users size={40} />,
    title: "INSTAGRAM NÃO É NEGÓCIO",
    desc: "Você está construindo sua casa em terreno alugado. O algoritmo manda, você obedece.",
    rotate: 3,
    variant: "purple" as const,
  },
  {
    icon: <ZapOff size={40} />,
    title: "TRÁFEGO SEM CONVERSÃO É DESPERDÍCIO",
    desc: "Atrair pessoas é fácil. Fazer elas comprarem exige tecnologia e funis validados.",
    rotate: -1,
    variant: "lime" as const,
  },
  {
    icon: <AlertTriangle size={40} />,
    title: "NEGÓCIO NÃO ESCALA SEM SISTEMA",
    desc: "Se você depende de processos manuais, você não tem um negócio, tem um emprego escravo.",
    rotate: 2,
    variant: "black" as const,
  },
  {
    icon: <TrendingDown size={40} />,
    title: "LENTIDÃO MATA CONVERSÃO",
    desc: "Cada segundo de carregamento custa 7% em vendas. Sua infraestrutura é seu gargalo.",
    rotate: -1,
    variant: "white" as const,
  },
  {
    icon: <Users size={40} />,
    title: "FALTA DE DADOS É TIRO NO ESCURO",
    desc: "Quem não mede, não gerencia. Decisões baseadas em 'achismo' destroem seu ROI.",
    rotate: 1,
    variant: "purple" as const,
  },
];

export const Problem = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".problem-title", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play reverse play reverse",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      });

      gsap.from(".problem-card", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          toggleActions: "play reverse play reverse",
        },
        scale: 0.8,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "back.out(1.7)",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-32 px-4 bg-white relative overflow-hidden border-b-[6px] border-black"
      id="problem"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-24 text-center problem-title">
          <div className="inline-block bg-black text-white px-8 py-2 neo-border mb-6 rotate-1">
            <span className="text-xl font-bold tracking-tighter">A REALIDADE DÓI</span>
          </div>
          
          <h2 className="text-7xl md:text-9xl font-display text-black leading-none mb-4 tracking-tighter">
            O <span className="text-purple underline decoration-lime decoration-8 underline-offset-8">PROBLEMA</span><br />
            É REAL.
          </h2>
          
          <p className="text-2xl md:text-3xl font-bold text-black/60 max-w-2xl mx-auto uppercase tracking-tighter mt-8">
            O PROBLEMA NÃO É FALTA DE TRÁFEGO. É FALTA DE ESTRUTURA.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {problems.map((p, i) => (
            <div 
              key={i} 
              className={cn(
                "problem-card group relative bg-white neo-border p-8 neo-shadow-hover transition-all duration-300 flex flex-col h-full",
                p.rotate === -2 ? "-rotate-2" : p.rotate === 3 ? "rotate-3" : p.rotate === -1 ? "-rotate-1" : p.rotate === 2 ? "rotate-2" : "rotate-1"
              )}
            >
              {/* Card Header with Icon */}
              <div className={cn(
                "w-16 h-16 neo-border flex items-center justify-center mb-8 shadow-[4px_4px_0px_#000000] group-hover:scale-110 transition-transform",
                p.variant === "purple" ? "bg-purple text-white" : 
                p.variant === "lime" ? "bg-lime text-black" : 
                p.variant === "black" ? "bg-black text-white" : "bg-white text-black"
              )}>
                {p.icon}
              </div>

              <h3 className="text-2xl font-display text-black mb-4 leading-none tracking-tighter uppercase">
                {p.title}
              </h3>
              
              <p className="text-lg font-mono font-bold text-black/70 leading-tight">
                {p.desc}
              </p>

              {/* Decorative corner */}
              <div className={cn(
                "absolute -right-2 -bottom-2 w-8 h-8 bg-black neo-border",
                p.variant === "purple" ? "bg-purple" : 
                p.variant === "lime" ? "bg-lime" : 
                p.variant === "black" ? "bg-black" : "bg-white"
              )} />
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <div className="inline-block bg-lime p-6 neo-border -rotate-1 neo-shadow">
            <p className="text-2xl md:text-3xl font-display text-black tracking-tighter">
              ESTAMOS AQUI PARA RESOLVER ISSO.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
