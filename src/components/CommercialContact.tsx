import React from 'react';
import { ArrowRight, Clock, Mail, MapPin, MessageSquare, Truck } from 'lucide-react';
import { getWhatsAppUrl, WHATSAPP_CONFIG } from '../config/whatsapp';

export const CommercialContact: React.FC = () => {
  const whatsappMsg =
    'Olá! Gostaria de falar com a equipe comercial da JOTI.style sobre uniformização para minha empresa.';

  return (
    <section id="contato" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-[#0F172A] rounded-2xl p-8 sm:p-12 text-white">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold tracking-wide text-slate-400">
              Atendimento Comercial
            </p>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight text-balance">
              Pronto para padronizar os uniformes da sua empresa?
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Conte quantos colaboradores sua equipe possui (mínimo de 5 peças), envie sua logo e tire dúvidas sobre prazos, tecidos, frete e condições comerciais diretamente com nossa equipe.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:items-center">
              <a
                href={getWhatsAppUrl(whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-white hover:bg-slate-100 text-slate-950 font-bold text-sm rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Falar com a equipe comercial ({WHATSAPP_CONFIG.displayNumber})</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#cores"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Ver cartela de cores</span>
              </a>
            </div>

            <div className="pt-6 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-slate-300">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{WHATSAPP_CONFIG.fullLocation}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{WHATSAPP_CONFIG.serviceHours}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Truck className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{WHATSAPP_CONFIG.coverage}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="truncate">{WHATSAPP_CONFIG.email}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
