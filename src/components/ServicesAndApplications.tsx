import React from 'react';
import { PRIORITY_SEGMENTS } from '../data/catalog';
import { PhotoSlot } from './PhotoSlot';

export const ServicesAndApplications: React.FC = () => {
  return (
    <section id="segmentos" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-2">
            Segmentos Prioritários
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight leading-tight text-balance">
            Uniformização desenhada para a rotina de quatro operações essenciais.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Em vez de atuar como uma loja genérica, concentramos nosso atendimento nas necessidades reais de padronização, durabilidade de uso e reposição das empresas destes quatro setores:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRIORITY_SEGMENTS.map((seg) => (
            <article
              key={seg.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <PhotoSlot
                src={seg.imagePath}
                alt={`Uniforme personalizado JOTI.style para ${seg.title}`}
                aspectClass="aspect-[4/3]"
                title={seg.title}
                specLabel="4:3 · Segmento"
                expectedPath={`/public${seg.imagePath}`}
              />

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#1E3A5F] tabular-nums">
                      {seg.number}.
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-950">
                      {seg.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {seg.painAndContext}
                  </p>

                  <p className="text-xs text-slate-500 leading-relaxed">
                    <strong className="font-semibold text-slate-700">Aplicações:</strong> {seg.application}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs font-medium text-slate-700">
                  {seg.recommendedSetup}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
