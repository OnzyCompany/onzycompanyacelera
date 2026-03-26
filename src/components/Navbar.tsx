import React, { useState, useEffect } from "react";
import { NeoButton } from "@/src/components/NeoButton";
import { Menu, X } from "lucide-react";
import { cn } from "@/src/lib/utils";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "SERVIÇOS", href: "#services" },
    { name: "MÉTODO", href: "#how-it-works" },
    { name: "PORTFÓLIO", href: "#portfolio" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-4 py-6",
        isScrolled ? "bg-white/90 backdrop-blur-md py-4 neo-border-b-4" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-3xl font-display text-black tracking-tighter">
          ONZY<span className="text-purple">COMPANY</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-bold uppercase tracking-tighter hover:text-purple transition-colors"
            >
              {link.name}
            </a>
          ))}
          <NeoButton variant="black" className="px-6 py-2 text-sm">
            CONTATO
          </NeoButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden bg-black text-white p-2 neo-border"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white neo-border-b-4 p-8 flex flex-col gap-8 md:hidden shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-2xl font-bold uppercase tracking-tighter hover:text-purple transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <NeoButton variant="black" className="w-full">
            CONTATO
          </NeoButton>
        </div>
      )}
    </nav>
  );
};
