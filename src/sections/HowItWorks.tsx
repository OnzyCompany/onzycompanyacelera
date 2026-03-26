import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/src/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const CheckIcon = ({ className = "" }) => (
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
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PlusIcon = ({ className = "" }) => (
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
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

const RocketIcon = ({ className = "" }) => (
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
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M21 10V14M21 28V32M10 21H14M28 21H32"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const phases = [
  {
    id: "01",
    phase: "PHASE_01",
    title: "DIAGNÓSTICO.",
    accentColor: "text-purple",
    bgColor: "bg-purple",
    rotate: "-rotate-1",
    icon: <CheckIcon className="w-10 h-10 rotate-3 text-purple" />,
    lines: [
      "ANALISAMOS SEU NEGÓCIO, TRÁFEGO",
      "E GARGALOS DE CONVERSÃO PARA",
      "CRIAR O PLANO DE ATAQUE.",
    ],
    alignment: "left",
  },
  {
    id: "02",
    phase: "PHASE_02",
    title: "CONSTRUÇÃO.",
    accentColor: "text-lime",
    bgColor: "bg-lime",
    rotate: "rotate-1",
    icon: <PlusIcon className="w-10 h-10 rotate-2 text-lime" />,
    lines: [
      "DESENVOLVEMOS SEU SITE, SISTEMA",
      "OU AUTOMAÇÃO COM FOCO TOTAL",
      "EM PERFORMANCE E RECEITA.",
    ],
    alignment: "right",
  },
  {
    id: "03",
    phase: "PHASE_03",
    title: "ESCALA.",
    accentColor: "text-purple",
    bgColor: "bg-purple",
    rotate: "-rotate-0.5",
    icon: <RocketIcon className="w-10 h-10 rotate-[3.5deg] text-purple" />,
    lines: [
      "AUTOMATIZAMOS PROCESSOS E",
      "OTIMIZAMOS CADA ETAPA PARA",
      "UM CRESCIMENTO ACELERADO.",
    ],
    alignment: "left",
  },
];

export const HowItWorks = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 40%",
          toggleActions: "play none none reverse",
        },
      });

      // Animate vertical line
      tl.from(".connector-line", {
        scaleY: 0,
        transformOrigin: "top",
        duration: 2,
        ease: "none",
      });

      // Animate each phase in sequence
      phases.forEach((_, index) => {
        const phaseSelector = `.phase-item-${index}`;
        const diamondSelector = `.diamond-${index}`;
        const lineSelector = `.line-${index}`;
        const cardSelector = `.card-${index}`;

        tl.from(diamondSelector, {
          scale: 0,
          rotate: 0,
          duration: 0.4,
          ease: "back.out(2)",
        }, index * 0.6 + 0.2);

        tl.from(lineSelector, {
          scaleX: 0,
          transformOrigin: phases[index].alignment === "left" ? "right" : "left",
          duration: 0.4,
        }, index * 0.6 + 0.4);

        tl.from(cardSelector, {
          x: phases[index].alignment === "left" ? -50 : 50,
          opacity: 0,
          duration: 0.5,
          ease: "power3.out",
        }, index * 0.6 + 0.6);
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-32 px-4 bg-[#f7f5f0] relative overflow-hidden"
      id="how-it-works"
    >
      {/* Background Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-lime neo-border rotate-12 opacity-20" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-purple neo-border -rotate-12 opacity-20" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-32">
          <div className="inline-block bg-black text-white px-6 py-2 neo-border mb-8 text-sm font-bold tracking-tighter -rotate-1">
            O CAMINHO DO PRODUTOR
          </div>
          
          <h2 className="text-8xl md:text-9xl font-display text-black leading-none mb-4 tracking-tighter">
            NOSSO
          </h2>
          
          <div className="inline-block bg-lime neo-border px-8 py-2 -rotate-2 mb-12">
            <h2 className="text-7xl md:text-8xl font-display text-white drop-shadow-[4px_4px_0px_#000000] tracking-tighter">
              MÉTODO.
            </h2>
          </div>
          
          <div className="bg-lime neo-border px-8 py-4 rotate-1 max-w-xl mx-auto neo-shadow">
            <p className="text-2xl md:text-3xl font-bold text-black uppercase tracking-tighter">
              DO ZERO AO SEU PRODUTO NO AR EM 3 ETAPAS.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative flex flex-col items-center">
          {/* Vertical Center Line */}
          <div className="connector-line absolute h-full w-2 bg-black top-0 left-1/2 -translate-x-1/2 z-0" />

          <div className="space-y-32 w-full relative z-10">
            {phases.map((phase, index) => (
              <div 
                key={phase.id}
                className={cn(
                  "flex w-full items-center relative min-h-[400px]",
                  phase.alignment === "left" ? "justify-start" : "justify-end"
                )}
              >
                {/* Connector Horizontal Line - FIXED: Only on one side */}
                <div 
                  className={cn(
                    `line-${index} absolute h-2 bg-black top-1/2 -translate-y-1/2 hidden md:block z-0`,
                    phase.alignment === "left" 
                      ? "right-1/2 w-[35%]" 
                      : "left-1/2 w-[35%]"
                  )} 
                />

                {/* Center Diamond */}
                <div className={cn(
                  `diamond-${index} absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-16 h-16 bg-white neo-border rotate-45 flex items-center justify-center neo-shadow z-20`
                )}>
                  <div className={cn("w-10 h-10 neo-border", phase.bgColor)}>
                    <div className="w-4 h-4 bg-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                  </div>
                </div>

                {/* Card */}
                <div className={cn(
                  `card-${index} w-full md:w-[45%] relative z-10`,
                  phase.rotate
                )}>
                  <div className="bg-white neo-border p-8 neo-shadow-hover">
                    <div className="flex justify-between items-start mb-8">
                      <div className={cn("p-4 neo-border -rotate-3 neo-shadow", phase.bgColor)}>
                        {phase.icon}
                      </div>
                      <div className={cn("px-4 py-1 neo-border rotate-2 text-xs font-bold", phase.bgColor, index % 2 === 0 ? "text-white" : "text-black")}>
                        {phase.phase}
                      </div>
                    </div>

                    <h3 className="text-4xl font-display italic underline mb-6">
                      {phase.title}
                    </h3>

                    <div className="space-y-1">
                      {phase.lines.map((line, i) => (
                        <p key={i} className="text-lg font-bold uppercase tracking-tighter leading-tight">
                          {line}
                        </p>
                      ))}
                    </div>
                    
                    <div className="absolute -right-1 bottom-0 w-4 h-4 bg-black" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
