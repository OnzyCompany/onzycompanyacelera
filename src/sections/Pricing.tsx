import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NeoCard } from "@/src/components/NeoCard";
import { NeoButton } from "@/src/components/NeoButton";
import { Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "BASE",
    price: "R$ 4.997",
    desc: "Para quem está começando e precisa de um site que converte.",
    features: [
      "Site Institucional de Alta Performance",
      "SEO Otimizado",
      "Design Neo-Brutalista",
      "Integração com WhatsApp",
      "Hospedagem Inclusa (1 ano)",
    ],
    variant: "white" as const,
    rotate: -1,
  },
  {
    name: "SCALE",
    price: "R$ 9.997",
    desc: "Para empresas que querem escalar e automatizar processos.",
    features: [
      "Tudo do Plano BASE",
      "Automação de Leads",
      "Sistema de Agendamento",
      "Dashboard de Resultados",
      "Suporte Prioritário",
    ],
    popular: true,
    variant: "purple" as const,
    rotate: 2,
  },
  {
    name: "DOMINAÇÃO",
    price: "SOB CONSULTA",
    desc: "Para quem quer dominar o mercado com tecnologia exclusiva.",
    features: [
      "Sistemas Customizados",
      "Aplicações Web/Mobile",
      "Bots com IA",
      "Consultoria de Crescimento",
      "Time de Tecnologia Dedicado",
    ],
    variant: "lime" as const,
    rotate: -2,
  },
];

export const Pricing = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pricing-card", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "back.out(1.2)",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-32 px-4 bg-black relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5 grid-stripes" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-24 text-center">
          <h2 className="text-6xl md:text-8xl mb-4 text-white">
            INVESTIMENTO <span className="text-lime">JUSTO</span>
          </h2>
          <p className="text-xl md:text-2xl font-bold uppercase tracking-tighter text-purple">
            VALOR QUE SE PAGA COM RESULTADO.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {plans.map((p, i) => (
            <div key={i} className="pricing-card flex flex-col">
              <NeoCard 
                variant={p.variant} 
                rotate={p.rotate}
                className="w-full h-full flex flex-col justify-between"
              >
                <div>
                  {p.popular && (
                    <span className="bg-black text-white px-4 py-1 text-xs font-display mb-4 inline-block">
                      MAIS POPULAR
                    </span>
                  )}
                  <h3 className="text-4xl mb-2">{p.name}</h3>
                  <div className="text-5xl font-display mb-6 tracking-tighter">
                    {p.price}
                  </div>
                  <p className="font-bold mb-8 opacity-80">{p.desc}</p>
                  
                  <ul className="space-y-4 mb-12">
                    {p.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-3 font-bold">
                        <Check className="mt-1 shrink-0" size={20} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <NeoButton 
                  variant={p.variant === "purple" ? "white" : "purple"}
                  className="w-full"
                >
                  ESCOLHER PLANO
                </NeoButton>
              </NeoCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
