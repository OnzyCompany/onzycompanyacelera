import React, { useState } from "react";
import { NeoCard } from "@/src/components/NeoCard";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "QUANTO CUSTA?",
    a: "Cada projeto é único. O valor é baseado na complexidade do sistema e no impacto financeiro que ele gerará para o seu negócio.",
  },
  {
    q: "QUANTO TEMPO LEVA?",
    a: "Sites e automações costumam levar de 15 a 30 dias. Sistemas complexos são entregues em módulos semanais.",
  },
  {
    q: "FUNCIONA PARA QUALQUER NEGÓCIO?",
    a: "Se você vende um produto ou serviço e quer escalar usando tecnologia, sim. Não trabalhamos com quem busca apenas 'beleza' sem foco em lucro.",
  },
  {
    q: "PRECISO ENTENDER DE TECNOLOGIA?",
    a: "Zero. Nós somos o seu braço tecnológico. Você foca na estratégia do seu negócio, nós cuidamos de toda a infraestrutura.",
  },
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-32 px-4 bg-white relative overflow-hidden grid-dots">
      <div className="max-w-4xl mx-auto">
        <div className="mb-24 text-center">
          <h2 className="text-6xl md:text-8xl mb-4">
            DÚVIDAS <span className="text-purple">COMUNS</span>
          </h2>
          <p className="text-xl md:text-2xl font-bold uppercase tracking-tighter text-lime">
            DIRETO AO PONTO. SEM ENROLAÇÃO.
          </p>
        </div>
        
        <div className="space-y-6">
          {faqs.map((f, i) => (
            <NeoCard 
              key={i} 
              variant={openIndex === i ? "purple" : "white"} 
              rotate={0}
              className="p-0 cursor-pointer"
              hoverEffect={false}
            >
              <div 
                className="p-8 flex justify-between items-center"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <h3 className="text-2xl md:text-3xl tracking-tight">{f.q}</h3>
                <div className="bg-black text-white p-2 neo-border">
                  {openIndex === i ? <Minus size={24} /> : <Plus size={24} />}
                </div>
              </div>
              
              {openIndex === i && (
                <div className="px-8 pb-8 pt-0">
                  <div className="h-1 w-full bg-black/20 mb-6" />
                  <p className="text-lg md:text-xl font-bold opacity-90 leading-relaxed">
                    {f.a}
                  </p>
                </div>
              )}
            </NeoCard>
          ))}
        </div>
      </div>
    </section>
  );
};
