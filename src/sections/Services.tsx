import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/src/lib/utils";
import { 
  Rocket, 
  Code, 
  Target, 
  Zap, 
  BarChart3, 
  Smartphone,
  Globe,
  Database
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "SITES INTELIGENTES",
    desc: "Não é apenas design. É uma máquina de conversão otimizada para transformar visitantes em clientes.",
    icon: <Globe className="w-8 h-8" />,
    color: "bg-purple",
    textColor: "text-white",
  },
  {
    title: "SISTEMAS PERSONALIZADOS",
    desc: "Desenvolvemos softwares sob medida para resolver gargalos específicos da sua operação.",
    icon: <Code className="w-8 h-8" />,
    color: "bg-lime",
    textColor: "text-black",
  },
  {
    title: "AUTOMAÇÕES",
    desc: "Elimine tarefas manuais. Criamos fluxos inteligentes que trabalham por você 24/7.",
    icon: <Zap className="w-8 h-8" />,
    color: "bg-black",
    textColor: "text-white",
  },
  {
    title: "APLICAÇÕES",
    desc: "Web apps e plataformas escaláveis com foco em experiência do usuário e performance.",
    icon: <Smartphone className="w-8 h-8" />,
    color: "bg-white",
    textColor: "text-black",
  },
  {
    title: "BOTS COM IA",
    desc: "Implementamos inteligência artificial para atendimento, vendas e triagem de leads.",
    icon: <Database className="w-8 h-8" />,
    color: "bg-purple",
    textColor: "text-white",
  },
];

export const Services = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-item", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          toggleActions: "play reverse play reverse",
        },
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out",
      });

      gsap.to(".services-marquee", {
        xPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-32 bg-black text-white relative overflow-hidden"
      id="services"
    >
      {/* Marquee Background */}
      <div className="absolute top-0 left-0 w-full overflow-hidden opacity-10 pointer-events-none select-none py-4 border-b border-white/20">
        <div className="services-marquee flex whitespace-nowrap text-8xl font-display uppercase">
          SERVICES SERVICES SERVICES SERVICES SERVICES SERVICES SERVICES SERVICES
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <div className="inline-block bg-lime text-black px-4 py-1 neo-border mb-6 -rotate-1">
              <span className="text-sm font-bold uppercase tracking-widest">O QUE ENTREGAMOS</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-display leading-none tracking-tighter">
              NOSSOS <span className="text-purple">SERVIÇOS.</span>
            </h2>
          </div>
          <p className="text-xl font-mono font-bold text-white/60 max-w-sm uppercase leading-tight">
            NÃO SOMOS UMA AGÊNCIA. SOMOS UM LABORATÓRIO DE RESULTADOS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-l border-t border-white/20">
          {services.map((service, i) => (
            <div 
              key={i}
              className="service-item group p-12 border-r border-b border-white/20 hover:bg-white/5 transition-colors relative overflow-hidden"
            >
              {/* Hover background effect */}
              <div className={cn(
                "absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity",
                service.color
              )} />

              <div className={cn(
                "w-16 h-16 neo-border flex items-center justify-center mb-8 rotate-3 group-hover:rotate-0 transition-transform",
                service.color,
                service.textColor,
                i === 2 ? "ring-4 ring-white" : ""
              )}>
                {service.icon}
              </div>

              <h3 className="text-3xl font-display mb-4 tracking-tighter uppercase">
                {service.title}
              </h3>
              
              <p className="text-lg font-mono font-bold text-white/50 leading-tight group-hover:text-white transition-colors">
                {service.desc}
              </p>

              <div className="mt-8 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="h-px flex-grow bg-white/20" />
                <span className="text-xs font-bold tracking-widest text-lime">EXPLORAR</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Decoration */}
      <div className="mt-32 border-y border-white/20 py-8 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between items-center gap-8">
          {["FULL STACK", "GROWTH HACKING", "UX/UI DESIGN", "COPYWRITING"].map((tag) => (
            <div key={tag} className="flex items-center gap-4">
              <div className="w-3 h-3 bg-lime rotate-45" />
              <span className="text-xl font-display tracking-tighter opacity-40">{tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
