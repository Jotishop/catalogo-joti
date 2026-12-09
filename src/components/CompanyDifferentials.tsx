import React from 'react';
import { WHATSAPP_CONFIG } from '../config/whatsapp';

export const CompanyDifferentials: React.FC = () => {
  const pillars = [
    {
      num: '01',
      title: 'Especialização em uniformes corporativos',
      desc: 'Estrutura pensada para compras empresariais recorrentes, sem ruído de moda casual ou especificações confusas.',
    },
    {
      num: '02',
      title: 'Padronização clara entre pedidos',
      desc: 'Dois modelos definidos (peito ou peito e costas), cartela de 22 cores e tabela adulta fixa para manter sua equipe uniforme.',
    },
    {
      num: '03',
      title: 'Referência organizada para novas contratações',
      desc: 'Quando um novo funcionário entra na equipe, sua empresa já tem o padrão de modelo, tecido e cor definido para agilizar a reposição.',
    },
    {
      num: '04',
      title: 'Atendimento consultivo e alcance nacional',
      desc: `Equipe comercial disponível de ${WHATSAPP_CONFIG.serviceHours.toLowerCase()}, com base em ${WHATSAPP_CONFIG.fullLocation} e ${WHATSAPP_CONFIG.coverage.toLowerCase()}.`,
    },
  ];

  return (
    <section id="diferenciais" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-2">
            Por que a JOTI.style
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight text-balance">
            Um fornecimento organizado para reduzir falhas de compra na sua empresa.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item) => (
            <div
              key={item.num}
              className="p-6 bg-slate-50 border border-slate-200 rounded-xl flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <span className="font-mono text-xs font-semibold text-[#1E3A5F] tabular-nums block">
                  {item.num}.
                </span>
                <h3 className="font-display text-base font-bold text-slate-950 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
