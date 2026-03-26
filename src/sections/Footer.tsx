import React from "react";
import { NeoButton } from "@/src/components/NeoButton";
import { Instagram, MessageCircle, ArrowUpRight, Github, Linkedin } from "lucide-react";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-32 px-4 bg-black text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5 grid-dots" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32">
          <div>
            <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl mb-12 text-lime leading-none break-words">
              VAMOS <span className="text-white">CONSTRUIR</span>?
            </h2>
            <p className="text-2xl md:text-3xl font-bold uppercase tracking-tighter mb-12 max-w-lg">
              PARE DE PERDER DINHEIRO COM ESTRUTURAS AMADORAS.
            </p>
            
            <div className="flex flex-wrap gap-6">
              <NeoButton variant="lime" className="group text-xl px-10 py-6">
                INICIAR PROJETO →
              </NeoButton>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl mb-8 text-purple">LINKS</h3>
              <ul className="space-y-4 text-xl font-bold uppercase tracking-tighter">
                <li><a href="#" className="hover:text-lime transition-colors flex items-center gap-2">HOME <ArrowUpRight size={20} /></a></li>
                <li><a href="#" className="hover:text-lime transition-colors flex items-center gap-2">SERVIÇOS <ArrowUpRight size={20} /></a></li>
                <li><a href="#" className="hover:text-lime transition-colors flex items-center gap-2">MÉTODO <ArrowUpRight size={20} /></a></li>
                <li><a href="#" className="hover:text-lime transition-colors flex items-center gap-2">PORTFÓLIO <ArrowUpRight size={20} /></a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl mb-8 text-purple">SOCIAL</h3>
              <ul className="space-y-4 text-xl font-bold uppercase tracking-tighter">
                <li><a href="#" className="hover:text-lime transition-colors flex items-center gap-2">LINKEDIN <Linkedin size={20} /></a></li>
                <li><a href="#" className="hover:text-lime transition-colors flex items-center gap-2">GITHUB <Github size={20} /></a></li>
                <li><a href="#" className="hover:text-lime transition-colors flex items-center gap-2">BEHANCE <ArrowUpRight size={20} /></a></li>
                <li><a href="#" className="hover:text-lime transition-colors flex items-center gap-2">DRIBBBLE <ArrowUpRight size={20} /></a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="h-1 w-full bg-white/20 neo-border mb-12" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-4xl font-display text-white">
            ONZY<span className="text-lime">COMPANY</span>
          </div>
          
          <div className="text-lg font-bold uppercase tracking-widest text-white/50 flex flex-col items-center md:items-start gap-2">
            <div>© 2026 <a href="https://www.instagram.com/onzy.company/" target="_blank" rel="noopener noreferrer" className="hover:text-lime transition-colors">ONZY COMPANY</a>. TODOS OS DIREITOS RESERVADOS.</div>
            <div className="text-xs opacity-60">Desenvolvido por <a href="https://www.instagram.com/jkayzz_/" target="_blank" rel="noopener noreferrer" className="hover:text-lime transition-colors underline underline-offset-4">jKayzz</a></div>
          </div>
          
          <button 
            onClick={scrollToTop}
            className="bg-lime text-black p-4 neo-border neo-shadow-hover transition-all"
          >
            VOLTAR AO TOPO
          </button>
        </div>
      </div>
    </footer>
  );
};
