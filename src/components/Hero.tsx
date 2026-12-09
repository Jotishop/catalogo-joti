import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageSquare, ZoomIn } from 'lucide-react';
import { getWhatsAppUrl, WHATSAPP_CONFIG } from '../config/whatsapp';
import { COMMERCIAL_RULES, COTTON_REAL_PHOTOS, POLYESTER_REAL_PHOTOS } from '../data/catalog';
import { LightboxItem } from './ImageLightbox';

interface HeroProps {
  onOpenLightbox: (items: LightboxItem[], startIndex?: number) => void;
}

const HERO_GALLERY: LightboxItem[] = [
  {
    src: COTTON_REAL_PHOTOS['15'],
    title: 'Algodão · Azul Marinho (Cód. 15)',
    subtitle: 'Vista real frente e costas — base empresarial',
    whatsappMsg:
      'Olá! Vi a camiseta Algodão Azul Marinho (Cód. 15) no catálogo da JOTI.style e gostaria de solicitar um orçamento.',
  },
  {
    src: POLYESTER_REAL_PHOTOS['16'],
    title: 'Poliéster · Azul Royal (Cód. 16)',
    subtitle: 'Vista real frente e costas — alta visibilidade operacional',
    whatsappMsg:
      'Olá! Vi a camiseta Poliéster Azul Royal (Cód. 16) no catálogo da JOTI.style e gostaria de solicitar um orçamento.',
  },
  {
    src: COTTON_REAL_PHOTOS['02'],
    title: 'Algodão · Preto (Cód. 02)',
    subtitle: 'Vista real frente e costas — padrão portaria e segurança',
    whatsappMsg:
      'Olá! Vi a camiseta Algodão Preto (Cód. 02) no catálogo da JOTI.style e gostaria de solicitar um orçamento.',
  },
  {
    src: POLYESTER_REAL_PHOTOS['04'],
    title: 'Poliéster · Cinza Grafite (Cód. 04)',
    subtitle: 'Vista real frente e costas — padrão indústria e logística',
    whatsappMsg:
      'Olá! Vi a camiseta Poliéster Cinza Grafite (Cód. 04) no catálogo da JOTI.style e gostaria de solicitar um orçamento.',
  },
];

export const Hero: React.FC<HeroProps> = ({ onOpenLightbox }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentHero = HERO_GALLERY[activeSlide];

  return (
    <section id="inicio" className="bg-white border-b border-slate-200 pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Coluna Principal: Dor do comprador -> Solução -> Ação */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-5">
              <p className="text-xs font-semibold tracking-wide text-[#1E3A5F]">
                Estamparia Corporativa · {WHATSAPP_CONFIG.fullLocation} · Envio Nacional
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-slate-950 tracking-tight leading-[1.12] text-balance">
                Chega de atrasos, falta de padrão e retrabalho na hora de uniformizar ou repor peças da sua equipe.
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
                Empresas de limpeza, segurança, logística e indústria sofrem quando fornecedores fogem do tom da malha, atrasam entregas ou dificultam novos lotes ao contratar um novo colaborador.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                A <strong className="font-semibold text-slate-900">JOTI.style</strong> é especializada em camisetas personalizadas para uniformização empresarial em <strong className="font-semibold text-slate-900">Algodão</strong> e <strong className="font-semibold text-slate-900">Poliéster</strong>, com dois modelos objetivos de estamparia, pedido mínimo a partir de <strong className="font-semibold text-slate-900">{COMMERCIAL_RULES.minimumOrderQty} peças</strong> e atendimento direto pelo WhatsApp.
              </p>
            </div>

            <div className="space-y-6 pt-1">
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                <a
                  href={getWhatsAppUrl(
                    'Olá! Preciso de orçamento para uniformes empresariais (a partir de 5 peças) e gostaria de falar com a equipe comercial da JOTI.style.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E3A5F] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>Solicitar orçamento no WhatsApp</span>
                </a>

                <a
                  href="#cores"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Explorar catálogo e cores</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>

              <div className="pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
                <div>
                  <strong className="block text-slate-950 font-semibold">Pedido mínimo de 5 peças</strong>
                  <span>Grade flexível do P ao XGG</span>
                </div>
                <div>
                  <strong className="block text-slate-950 font-semibold">2 modelos objetivos</strong>
                  <span>Peito (10×10) ou Peito + Costas (25×17)</span>
                </div>
                <div>
                  <strong className="block text-slate-950 font-semibold">Atendimento próximo</strong>
                  <span>{WHATSAPP_CONFIG.serviceHours}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Coluna Visual com Fotografia Real Frente e Costas sem cortes */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-xs">
              <div className="relative aspect-square bg-[#E6E8EB] overflow-hidden">
                <img
                  src={currentHero.src}
                  alt={currentHero.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain block"
                />

                <button
                  type="button"
                  onClick={() => onOpenLightbox(HERO_GALLERY, activeSlide)}
                  aria-label={`Ampliar fotografia: ${currentHero.title}`}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 hover:bg-white text-slate-900 border border-slate-300 rounded-md text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Ampliar vista</span>
                </button>
              </div>

              {/* Miniaturas reais clicáveis */}
              <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {HERO_GALLERY.map((item, idx) => {
                    const isActive = idx === activeSlide;
                    return (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`Exibir ${item.title}`}
                        aria-pressed={isActive}
                        className={`w-12 h-12 rounded-md overflow-hidden border transition-all bg-[#E6E8EB] cursor-pointer ${
                          isActive
                            ? 'border-[#0F172A] ring-2 ring-[#0F172A]/20'
                            : 'border-slate-300 opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain block"
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="text-right min-w-0 hidden sm:block">
                  <p className="text-xs font-bold text-slate-950 truncate">{currentHero.title}</p>
                  <p className="text-[11px] text-slate-500 truncate">Frente e costas reais</p>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-[#0F172A] text-white">
                <p className="text-xs font-semibold text-white">
                  {currentHero.title}
                </p>
                <p className="text-[11px] text-slate-300 mt-0.5">
                  {WHATSAPP_CONFIG.averageLeadTime}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
