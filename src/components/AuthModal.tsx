import React from "react";
import { X, Lock } from "lucide-react";
import { NeoButton } from "@/src/components/NeoButton";
import { cn } from "@/src/lib/utils";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal = ({ isOpen, onClose }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-md bg-white neo-border neo-shadow-lime p-8 animate-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1 neo-border bg-white hover:bg-gray-100 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="mb-8">
          <h2 className="text-4xl font-display italic leading-none mb-2">
            ENTRAR NO <br />
            <span className="bg-lime px-2 not-italic">JOGO</span>
          </h2>
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">
            PREENCHA PARA ANÁLISE TÉCNICA.
          </p>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest">SEU NOME</label>
            <input 
              type="text" 
              placeholder="NOME COMPLETO"
              className="w-full p-4 neo-border font-bold placeholder:opacity-30 focus:outline-none focus:ring-2 focus:ring-lime"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest">SEU NÚMERO (COM DDD)</label>
            <input 
              type="text" 
              placeholder="(XX) X XXXX-XXXX"
              className="w-full p-4 neo-border font-bold placeholder:opacity-30 focus:outline-none focus:ring-2 focus:ring-lime"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest">@ DO INSTAGRAM</label>
            <input 
              type="text" 
              placeholder="@USUARIO"
              className="w-full p-4 neo-border font-bold placeholder:opacity-30 focus:outline-none focus:ring-2 focus:ring-lime"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest">@ DO TIKTOK <span className="opacity-40">(OPCIONAL)</span></label>
            <input 
              type="text" 
              placeholder="@USUARIO"
              className="w-full p-4 neo-border font-bold placeholder:opacity-30 focus:outline-none focus:ring-2 focus:ring-lime"
            />
          </div>

          <button 
            disabled
            className="w-full p-6 neo-border bg-gray-100 text-gray-400 font-display flex items-center justify-center gap-2 cursor-not-allowed relative overflow-hidden"
          >
            <div className="absolute inset-0 grid-stripes opacity-10" />
            BLOQUEADO <Lock size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};
