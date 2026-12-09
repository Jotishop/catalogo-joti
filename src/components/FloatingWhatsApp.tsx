import React from 'react';
import { MessageSquare } from 'lucide-react';
import { getWhatsAppUrl, WHATSAPP_CONFIG } from '../config/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <aside aria-label="Atendimento rápido" className="fixed bottom-4 right-4 z-50">
      <a
        href={getWhatsAppUrl('Olá! Gostaria de solicitar um orçamento de uniformes com a JOTI.style.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Falar no WhatsApp ${WHATSAPP_CONFIG.displayNumber}`}
        className="inline-flex items-center gap-2 bg-[#0F172A] hover:bg-[#1E3A5F] text-white px-4 py-3 rounded-lg shadow-lg border border-slate-700 transition-colors text-xs font-semibold whitespace-nowrap"
      >
        <MessageSquare className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">WhatsApp Comercial</span>
        <span className="sm:hidden">Orçamento</span>
      </a>
    </aside>
  );
};
