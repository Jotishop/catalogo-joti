import React from 'react';
import { COMMERCIAL_RULES } from '../data/catalog';
import { getWhatsAppUrl, WHATSAPP_CONFIG } from '../config/whatsapp';
import { ArrowRight, CheckCircle2, Info, MessageSquare } from 'lucide-react';

export const PricingTable: React.FC = () => {
  const criteria = [
    {
      num: '01',
      title: `Pedido mínimo a partir de ${COMMERCIAL_RULES.minimumOrderQty} peças`,
      desc: 'Permite atender tanto equipes enxutas quanto novas contratações ou reposições pontuais com mistura livre na grade (P ao XGG).',
    },
    {
      num: '02',
      title: 'Tecido e cor selecionados',
      desc: 'A escolha entre Algodão ou Poliéster e a combinação de cores do lote são consideradas diretamente na proposta comercial.',
    },
    {
      num: '03',
      title: 'Modelo 1 ou Modelo 2 de estamparia',
      desc: 'Aplicação apenas no peito esquerdo (10 × 10 cm) ou frente e costas completas (10 × 10 cm + 25 × 17 cm).',
    },
    {
      num: '04',
      title: 'Volume do pedido e envio nacional',
      desc: 'Quantidades maiores contam com negociação direta pelo WhatsApp, com cálculo de frete para o CEP da sua empresa.',
    },
  ];

  return (
    <section id="condicoes" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-2">
            Condições Comerciais e Orçamento
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight text-balance">
            Proposta personalizada diretamente pelo WhatsApp a partir de {COMMERCIAL_RULES.minimumOrderQty} peças.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Para evitar valores genéricos que não refletem a necessidade da sua empresa, cada orçamento é montado pela nossa equipe comercial de acordo com o modelo, tecido e volume do lote.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 bg-[#0F172A] text-white flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-200">
              Critérios da Proposta Comercial JOTI.style
            </span>
            <span className="text-xs text-slate-300 tabular-nums">
              Pedido mínimo: {COMMERCIAL_RULES.minimumOrderQty} peças
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-slate-200">
            {criteria.map((item) => (
              <div key={item.num} className="p-6 bg-white flex items-start gap-3.5">
                <span className="font-mono text-xs font-semibold text-[#1E3A5F] pt-0.5 shrink-0">
                  {item.num}.
                </span>
                <div className="space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-slate-950">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex items-start gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#1E3A5F] shrink-0 mt-0.5" />
                <span>{COMMERCIAL_RULES.artworkNote}</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-500">
                <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>
                  {WHATSAPP_CONFIG.averageLeadTime}. Pagamento e faturamento confirmados no atendimento.
                </span>
              </div>
            </div>

            <a
              href={getWhatsAppUrl(
                'Olá! Gostaria de receber um orçamento personalizado da JOTI.style para uniformes empresariais (pedido mínimo a partir de 5 peças).'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0F172A] hover:bg-[#1E3A5F] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Solicitar orçamento pelo WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
