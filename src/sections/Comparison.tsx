import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NeoCard } from "@/src/components/NeoCard";
import { NeoButton } from "@/src/components/NeoButton";
import { Check, X as CloseIcon, ArrowRight } from "lucide-react";
import { cn } from "@/src/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface GameCheckboxProps {
  checked: boolean;
  onChange: () => void;
  type: "check" | "cross";
}

const GameCheckbox = ({ checked, onChange, type }: GameCheckboxProps) => {
  return (
    <button
      onClick={onChange}
      className={cn(
        "w-8 h-8 neo-border flex items-center justify-center transition-all duration-75 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
        checked 
          ? (type === "check" ? "bg-lime neo-shadow-hover" : "bg-red-500 neo-shadow-hover") 
          : "bg-white neo-shadow"
      )}
    >
      {checked && (
        type === "check" 
          ? <Check size={20} className="text-black stroke-[3]" /> 
          : <CloseIcon size={20} className="text-white stroke-[3]" />
      )}
    </button>
  );
};

export const Comparison = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({
    "receita": true,
    "autonomia": true,
    "dados": true,
    "equity": true,
    "avulso": false,
    "aprovacao": false,
    "audiencia": false,
    "zero": false,
  });

  const toggle = (id: string) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".comparison-content", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
          toggleActions: "play reverse play reverse",
        },
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      });

      gsap.from(".comparison-cards", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 40%",
          toggleActions: "play reverse play reverse",
        },
        scale: 0.8,
        opacity: 0,
        duration: 1.2,
        ease: "back.out(1.2)",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-32 px-4 bg-[#F5F5F0] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="comparison-content mb-20">
          <div className="inline-block bg-red-600 text-white px-4 py-1 neo-border mb-8 text-xs font-black uppercase tracking-widest">
            REAL TALK 💀
          </div>
          <h2 className="text-6xl md:text-8xl lg:text-9xl mb-12 leading-[0.85] font-display italic">
            SITE BONITO <br />
            NÃO VENDE.
          </h2>
          
          <div className="max-w-2xl border-l-4 border-black pl-8 space-y-4">
            <p className="text-2xl md:text-3xl font-bold uppercase tracking-tighter leading-tight">
              90% DOS SITES SÃO APENAS DECORAÇÃO CARA.
            </p>
            <p className="text-2xl md:text-3xl font-bold uppercase tracking-tighter leading-tight">
              <span className="bg-lime px-2">SITES LENTOS E SEM ESTRATÉGIA</span> MATAM SEU LUCRO E DESPERDIÇAM SEU TRÁFEGO.
            </p>
          </div>
        </div>

        {/* Cards Container */}
        <div className="comparison-cards relative mt-32 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-0">
          {/* Left Card: Agência Comum */}
          <div className="relative z-10 w-full max-w-md lg:-mr-8 lg:-mt-12">
            <NeoCard variant="white" rotate={-2} className="p-8 opacity-60 hover:opacity-100 transition-opacity">
              <div className="bg-red-600 text-white px-4 py-1 text-[10px] font-display inline-block mb-4">
                OLD_WAY_2024
              </div>
              <h3 className="text-4xl font-display text-gray-400 mb-8 uppercase">AGÊNCIA COMUM</h3>
              
              <ul className="space-y-6">
                {[
                  { id: "avulso", label: "Site apenas 'bonito'" },
                  { id: "aprovacao", label: "Dependência de manual" },
                  { id: "audiencia", label: "Sem foco em conversão" },
                  { id: "zero", label: "Custo sem retorno" },
                ].map((item) => (
                  <li key={item.id} className="flex items-center gap-4">
                    <GameCheckbox 
                      type="cross" 
                      checked={true} 
                      onChange={() => {}} 
                    />
                    <span className="text-xl font-bold uppercase tracking-tighter line-through opacity-40">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </NeoCard>
          </div>

          {/* VS Circle */}
          <div className="relative z-30 w-20 h-20 rounded-full bg-white neo-border flex items-center justify-center text-3xl font-display italic neo-shadow lg:mx-0 my-4 lg:my-0">
            VS
          </div>

          {/* Right Card: Onzy Company */}
          <div className="relative z-20 w-full max-w-md lg:-ml-8">
            <NeoCard variant="lime" rotate={2} className="p-8 neo-shadow-purple">
              <div className="bg-purple text-white px-4 py-1 text-[10px] font-display inline-block mb-4">
                TECH_DRIVEN_2026
              </div>
              <h3 className="text-4xl font-display mb-8">
                <a href="https://www.instagram.com/onzy.company/" target="_blank" rel="noopener noreferrer" className="hover:text-purple transition-colors">
                  ONZY <br />COMPANY
                </a>
              </h3>
              
              <ul className="space-y-6 mb-12">
                {[
                  { id: "receita", label: "SISTEMAS QUE VENDEM" },
                  { id: "autonomia", label: "AUTOMAÇÃO TOTAL" },
                  { id: "dados", label: "FOCO EM ROI" },
                  { id: "equity", label: "INFRAESTRUTURA ESCALÁVEL" },
                ].map((item) => (
                  <li key={item.id} className="flex items-center gap-4">
                    <GameCheckbox 
                      type="check" 
                      checked={checkedItems[item.id]} 
                      onChange={() => toggle(item.id)} 
                    />
                    <span className="text-xl font-bold uppercase tracking-tighter">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>

              <NeoButton variant="black" className="w-full group">
                INICIAR PROJETO <ArrowRight className="inline-block ml-2 group-hover:translate-x-2 transition-transform" />
              </NeoButton>
            </NeoCard>
            
            {/* Lightning Bolt Icon */}
            <div className="absolute -top-6 -right-6 w-12 h-12 bg-white neo-border flex items-center justify-center rotate-12 neo-shadow">
              <Zap size={24} className="fill-black" />
            </div>
          </div>
        </div>
      </div>

      {/* Background visual noise */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5 grid-stripes" />
    </section>
  );
};

const Zap = ({ size, className, fill }: { size: number, className?: string, fill?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill={fill || "none"} 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);
