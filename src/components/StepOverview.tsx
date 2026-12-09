import React from 'react';
import { getWhatsAppUrl, WHATSAPP_CONFIG } from '../config/whatsapp';
import { COMMERCIAL_RULES } from '../data/catalog';
import { ArrowRight } from 'lucide-react';

export const StepOverview: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Definição de modelo, tecido e cor',
      desc: 'Escolha entre Modelo 1 ou 2, Algodão ou Poliéster e a cor dentre as opções da cartela.',
    },
    {
      num: '02',
      title: `Grade P ao XGG (mín. ${COMMERCIAL_RULES.minimumOrderQty} peças)`,
      desc: `Organize as quantidades por tamanho conforme as necessidades da sua equipe, a partir de ${COMMERCIAL_RULES.minimumOrderQty} unidades.`,
    },
    {
      num: '03',
      title: 'Envio da logo e orçamento no WhatsApp',
      desc: 'Encaminhe sua arte e quantidades pelo WhatsApp para conferirmos prazo, frete e proposta comercial.',
    },
    {
      num: '04',
      title: 'Aprovação do layout e produção',
      desc: `Após aprovação formal do layout digital, iniciamos a produção. ${WHATSAPP_CONFIG.averageLeadTime}.`,
    },
    {
      num: '05',
      title: 'Retirada ou envio nacional',
      desc: `Retirada em ${WHATSAPP_CONFIG.fullLocation} ou envio para empresas em todo o Brasil.`,
    },
  ];

  return (
    <section id="processo" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-2">
            Como Funciona o Atendimento
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight text-balance">
            Do orçamento à entrega sem etapas burocráticas.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Fluxo transparente com atendimento direto de {WHATSAPP_CONFIG.serviceHours.toLowerCase()}.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((s) => (
            <div
              key={s.num}
              className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-[#1E3A5F] block mb-3 tabular-nums">
                  {s.num}.
                </span>
                <h3 className="font-bold text-sm sm:text-base text-slate-950 leading-snug mb-2">
                  {s.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-950">
              Quer validar seu pedido com um consultor comercial agora?
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              {WHATSAPP_CONFIG.serviceHours} · {WHATSAPP_CONFIG.coverage}
            </p>
          </div>

          <a
            href={getWhatsAppUrl(
              'Olá! Gostaria de conversar sobre os prazos e condições para os uniformes da minha empresa.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0F172A] hover:bg-[#1E3A5F] text-white font-semibold text-xs rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span>Falar com consultor</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
