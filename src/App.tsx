import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "@/src/components/Navbar";
import { Hero } from "@/src/sections/Hero";
import { Marquee } from "@/src/components/Marquee";
import { Problem } from "@/src/sections/Problem";
import { Services } from "@/src/sections/Services";
import { Portfolio } from "@/src/sections/Portfolio";
import { FAQ } from "@/src/sections/FAQ";
import { Manifesto } from "@/src/sections/Manifesto";
import { Footer } from "@/src/sections/Footer";
import { Comparison } from "@/src/sections/Comparison";
import { HowItWorks } from "./sections/HowItWorks";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // Smooth scroll behavior for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });

    // Global reveal animations
    gsap.utils.toArray<HTMLElement>(".reveal-on-scroll").forEach((elem) => {
      gsap.fromTo(
        elem,
        { y: 50, opacity: 0 },
        {
          scrollTrigger: {
            trigger: elem,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reverse",
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
        }
      );
    });
  }, []);

  const marqueeItems = [
    "SITES QUE VENDEM",
    "AUTOMAÇÕES INTELIGENTES",
    "SISTEMAS QUE GERAM RECEITA",
    "PRODUTOS ESCALÁVEIS",
    "SEM DEPENDER DE PLATAFORMA",
  ];

  return (
    <div className="min-h-screen selection:bg-lime selection:text-black">
      <Navbar />
      
      <main>
        <Hero />
        
        <Marquee items={marqueeItems} className="-rotate-2 z-20 relative" />
        
        <Comparison />
        
        <Marquee items={["SITE BONITO NÃO VENDE", "SISTEMAS QUE FUNCIONAM", "ONZY COMPANY", "TECNOLOGIA QUE GERA RECEITA"]} className="z-20 relative" reverse />
        
        <div id="problem">
          <Problem />
        </div>
        
        <div id="services">
          <Services />
        </div>
        
        <Marquee items={marqueeItems} reverse className="rotate-1 z-20 relative" />
        
        <HowItWorks />
        
        <div id="portfolio">
          <Portfolio />
        </div>
        
        <div id="faq">
          <FAQ />
        </div>
        
        <Manifesto />
      </main>
      
      <Footer />
    </div>
  );
}
