import React from 'react';
import { OFFICIAL_PRICING_TIERS, PRICING_POLICY } from '../data/catalog';
import { ArrowRight, Info } from 'lucide-react';

interface PricingTableProps {
  onSelectTierQty: (qty: number) => void;
}

export const PricingTable: React.FC<PricingTableProps> = ({ onSelectTierQty }) => {
  return (
    <section id="precos" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-2">
            Tabela de Referência
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight text-balance">
            Faixas de quantidade e valores unitários de referência.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Esta tabela alimenta diretamente o simulador de orçamento abaixo, garantindo transparência e consistência nos cálculos.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 bg-[#0F172A] text-white flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-200">
              Tabela de Referência por Quantidade
            </span>
            <span className="text-xs text-slate-300 tabular-nums">
              Faixa inicial da tabela: {PRICING_POLICY.minimumReferenceQty} peças
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                  <th scope="col" className="py-3.5 px-6">Faixa de quantidade</th>
                  <th scope="col" className="py-3.5 px-6 text-right">Valor unitário de referência</th>
                  <th scope="col" className="py-3.5 px-6 text-right">Simulação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-800">
                {OFFICIAL_PRICING_TIERS.map((tier) => {
                  const formattedPrice = tier.unitPrice.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  });

                  return (
                    <tr
                      key={tier.label}
                      className={`hover:bg-slate-50 transition-colors ${
                        tier.isPopular ? 'bg-slate-50/70' : ''
                      }`}
                    >
                      <td className="py-4 px-6 font-semibold text-slate-950 tabular-nums">
                        <span>{tier.label}</span>
                        {tier.isPopular && (
                          <span className="ml-2 text-xs font-medium text-[#1E3A5F]">
                            · Faixa corporativa frequente
                          </span>
                        )}
                      </td>

                      <td className="py-4 px-6 text-right tabular-nums">
                        <span className="font-display font-bold text-slate-950 text-base sm:text-lg">
                          {formattedPrice}
                        </span>
                        <span className="text-xs text-slate-500 ml-1">/ un.</span>
                      </td>

                      <td className="py-4 px-6 text-right">
                        <button
                          type="button"
                          onClick={() => onSelectTierQty(tier.min)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A5F] hover:text-slate-950 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                        >
                          <span>Simular {tier.min}+</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-200 flex items-start gap-3 text-xs text-slate-600 leading-relaxed">
            <Info className="w-4 h-4 text-[#1E3A5F] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p>{PRICING_POLICY.commercialValidationNote}</p>
              <p className="text-slate-500">{PRICING_POLICY.xggPendingNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
