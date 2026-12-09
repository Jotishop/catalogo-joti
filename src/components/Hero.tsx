import React from 'react';
import { getWhatsAppUrl, WHATSAPP_CONFIG } from '../config/whatsapp';
import { PhotoSlot } from './PhotoSlot';
import { ArrowRight, MessageSquare } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="bg-white border-b border-slate-200 pt-10 pb-14 sm:pt-16 sm:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Coluna Principal: Dor do comprador -> Solução -> Ação */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <p className="text-xs font-semibold tracking-wide text-[#1E3A5F]">
                Uniformização Empresarial · São Vicente, Itajaí/SC · Envio para todo o Brasil
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-slate-950 tracking-tight leading-[1.12] text-balance">
                Chega de atrasos, falta de padrão e retrabalho na hora de uniformizar ou repor peças da sua equipe.
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
                Empresas de limpeza, segurança, logística e indústria enfrentam fornecedores que atrasam entregas, fogem do padrão de cor e dificultam pedidos menores quando entra um novo funcionário.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                A <strong className="font-semibold text-slate-900">JOTI.style</strong> atua com foco em camisetas personalizadas para uniformização corporativa, estruturando modelos objetivos de estampa, grade adulta completa e referência organizada para facilitar suas futuras reposições.
              </p>
            </div>

            <div className="space-y-6 pt-2">
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                <a
                  href="#simulador"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E3A5F] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Simular orçamento</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={getWhatsAppUrl('Olá! Preciso de orçamento para uniformes empresariais e gostaria de falar com a equipe comercial da JOTI.style.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-[#1E3A5F]" />
                  <span>Solicitar orçamento no WhatsApp</span>
                </a>
              </div>

              <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
                <span>2 modelos objetivos de estampa</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>{WHATSAPP_CONFIG.averageLeadTime}</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Atendimento {WHATSAPP_CONFIG.serviceHours.toLowerCase()}</span>
              </div>
            </div>
          </div>

          {/* Coluna Visual Preparada para Foto Real */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 flex flex-col justify-between border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
              <PhotoSlot
                src="/images/hero/uniformizacao-equipe.webp"
                alt="Equipe empresarial uniformizada com camisetas personalizadas JOTI.style"
                aspectClass="aspect-[4/3] lg:flex-1"
                title="Uniformização para equipes em operação"
                specLabel="4:3 · Hero"
                expectedPath="/public/images/hero/uniformizacao-equipe.webp"
              />
              <div className="px-5 py-4 bg-[#0F172A] text-white space-y-1">
                <p className="text-xs font-semibold text-white">
                  Padronização visual contínua para empresas
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Poliéster e algodão em 22 cores de catálogo, com grade adulta do P ao XGG.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
