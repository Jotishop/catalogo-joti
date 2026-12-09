import React, { useState } from 'react';
import { Logo } from './Logo';
import { getWhatsAppUrl, WHATSAPP_CONFIG } from '../config/whatsapp';
import { Menu, MessageSquare, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Segmentos', href: '#segmentos' },
    { label: 'Modelos', href: '#modelos' },
    { label: 'Tecidos', href: '#tecidos' },
    { label: 'Cores', href: '#cores' },
    { label: 'Medidas', href: '#medidas' },
    { label: 'Reposição', href: '#reposicao' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-6">
        <a href="#inicio" className="flex items-center shrink-0" aria-label="JOTI.style Início">
          <Logo />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors py-1 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden sm:flex items-center shrink-0">
          <a
            href={getWhatsAppUrl(
              'Olá! Gostaria de solicitar um orçamento de uniformes empresariais com a JOTI.style.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0F172A] hover:bg-[#1E3A5F] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5 shrink-0" />
            <span>Solicitar orçamento</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-700 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-[#1E3A5F] rounded-lg cursor-pointer"
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <nav aria-label="Navegação mobile" className="grid grid-cols-1 gap-1 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-slate-800 hover:bg-slate-100 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#condicoes"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-slate-800 hover:bg-slate-100 transition-colors"
            >
              Condições comerciais
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-slate-800 hover:bg-slate-100 transition-colors"
            >
              Dúvidas frequentes
            </a>
          </nav>

          <div className="pt-3 border-t border-slate-200">
            <a
              href={getWhatsAppUrl(
                'Olá! Gostaria de solicitar um orçamento de uniformes empresariais com a JOTI.style.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#0F172A] text-white rounded-lg text-xs font-semibold"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Falar no WhatsApp ({WHATSAPP_CONFIG.displayNumber})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
