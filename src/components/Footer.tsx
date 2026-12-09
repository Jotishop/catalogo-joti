import React from 'react';
import { Logo } from './Logo';
import { WHATSAPP_CONFIG, getWhatsAppUrl } from '../config/whatsapp';
import { ArrowUp, Clock, Instagram, Mail, MapPin, MessageSquare } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-900 pt-14 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          {/* Institucional */}
          <div className="md:col-span-5 space-y-4">
            <Logo variant="footer" light />
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              Estamparia corporativa especializada em camisetas personalizadas para uniformização empresarial em Algodão e Poliéster, com pedido mínimo a partir de 5 peças.
            </p>
            <div className="space-y-1.5 text-xs text-slate-400 pt-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{WHATSAPP_CONFIG.fullLocation}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{WHATSAPP_CONFIG.serviceHours}</span>
              </div>
              <p className="text-slate-400">{WHATSAPP_CONFIG.coverage}</p>
            </div>
          </div>

          {/* Navegação */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold tracking-wide text-slate-400">
              Catálogo Corporativo
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <a href="#segmentos" className="hover:text-white transition-colors">
                  Segmentos Prioritários
                </a>
              </li>
              <li>
                <a href="#modelos" className="hover:text-white transition-colors">
                  Modelos 1 e 2
                </a>
              </li>
              <li>
                <a href="#tecidos" className="hover:text-white transition-colors">
                  Algodão e Poliéster
                </a>
              </li>
              <li>
                <a href="#cores" className="hover:text-white transition-colors">
                  Cartela de Cores
                </a>
              </li>
              <li>
                <a href="#condicoes" className="hover:text-white transition-colors">
                  Condições Comerciais
                </a>
              </li>
              <li>
                <a href="#medidas" className="hover:text-white transition-colors">
                  Guia de Medidas (P ao XGG)
                </a>
              </li>
              <li>
                <a href="#reposicao" className="hover:text-white transition-colors">
                  Reposição de Uniformes
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-white transition-colors">
                  Galeria Real
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Canais Oficiais */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold tracking-wide text-slate-400">
              Canais Oficiais
            </h4>

            <div className="space-y-2.5 text-xs text-slate-300">
              <a
                href={getWhatsAppUrl(
                  'Olá! Gostaria de falar com a equipe comercial da JOTI.style.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <div className="w-8 h-8 rounded-md bg-white text-slate-950 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">WhatsApp Comercial</div>
                  <div className="font-bold text-white">{WHATSAPP_CONFIG.displayNumber}</div>
                </div>
              </a>

              <a
                href={WHATSAPP_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <div className="w-8 h-8 rounded-md bg-slate-800 text-white flex items-center justify-center shrink-0 border border-slate-700">
                  <Instagram className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Instagram</div>
                  <div className="font-bold text-white">{WHATSAPP_CONFIG.instagram}</div>
                </div>
              </a>

              <a
                href={`mailto:${WHATSAPP_CONFIG.email}`}
                className="flex items-center gap-2 text-slate-400 hover:text-white text-xs pt-1 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>{WHATSAPP_CONFIG.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} JOTI.style · {WHATSAPP_CONFIG.fullLocation}.
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
