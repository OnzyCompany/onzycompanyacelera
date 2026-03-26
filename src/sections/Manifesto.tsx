import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NeoButton } from "@/src/components/NeoButton";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export const Manifesto = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".manifesto-word");
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=400%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          toggleActions: "play reverse play reverse",
        }
      });

      tl.fromTo(words, 
        { opacity: 0.1, y: 20 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 1, ease: "power2.out" }
      );

      tl.fromTo(".manifesto-cta",
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" },
        "+=0.2"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      id="manifesto"
      className="min-h-screen flex items-center justify-center py-48 px-4 bg-black text-white relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20 grid-stripes" />
      
      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <div ref={textRef} className="space-y-12 md:space-y-24">
          <h2 className="text-5xl md:text-7xl lg:text-9xl leading-[0.9] tracking-tighter flex flex-wrap justify-center gap-x-4">
            {"A INTERNET NÃO PRECISA DE MAIS SITES BONITOS.".split(" ").map((word, i) => (
              <span key={i} className="manifesto-word inline-block">{word}</span>
            ))}
          </h2>
          <h2 className="text-5xl md:text-7xl lg:text-9xl leading-[0.9] tracking-tighter text-lime flex flex-wrap justify-center gap-x-4">
            {"PRECISA DE SISTEMAS QUE FUNCIONAM.".split(" ").map((word, i) => (
              <span key={i} className="manifesto-word inline-block">{word}</span>
            ))}
          </h2>
          
          <h2 className="text-5xl md:text-7xl lg:text-9xl leading-[0.9] tracking-tighter flex flex-wrap justify-center gap-x-4">
            {"SE NÃO GERA DINHEIRO, É DECORAÇÃO.".split(" ").map((word, i) => (
              <span key={i} className="manifesto-word inline-block">{word}</span>
            ))}
          </h2>
          
          <div className="mt-24 flex flex-col items-center gap-12">
            <p className="text-3xl md:text-5xl font-display uppercase tracking-widest text-white/50 flex flex-wrap justify-center gap-x-4">
              {"A ONZY NÃO DECORA. A GENTE CONSTRÓI MÁQUINAS.".split(" ").map((word, i) => (
                <span key={i} className="manifesto-word inline-block">{word}</span>
              ))}
            </p>
            <div className="manifesto-cta opacity-0">
              <NeoButton variant="lime" className="mt-12 group">
                QUERO MINHA MÁQUINA <ArrowRight className="inline-block ml-2 group-hover:translate-x-2 transition-transform" />
              </NeoButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
