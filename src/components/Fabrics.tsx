import React, { useState } from 'react';
import { FABRICS, FabricId, FINISHING_HIGHLIGHTS } from '../data/catalog';
import { getWhatsAppUrl } from '../config/whatsapp';
import { PhotoSlot } from './PhotoSlot';
import { LightboxItem } from './ImageLightbox';
import { ArrowRight, Check, MessageSquare } from 'lucide-react';

interface FabricsProps {
  selectedFabric: FabricId;
  onSelectFabric: (fabric: FabricId) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex?: number) => void;
}

export const Fabrics: React.FC<FabricsProps> = ({
  selectedFabric,
  onSelectFabric,
  onOpenLightbox,
}) => {
  const [activeSampleByFabric, setActiveSampleByFabric] = useState<Record<FabricId, number>>({
    algodao: 0,
    poliester: 0,
  });

  return (
    <section id="tecidos" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-2">
            Especificações de Tecido e Acabamento
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight text-balance">
            Camisetas empresariais em Algodão e Poliéster.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Clique nas miniaturas abaixo de cada tecido para conferir fotografias reais de frente e costas e compare a indicação de uso para a sua operação.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {FABRICS.map((fabric) => {
            const isSelected = selectedFabric === fabric.id;
            const sampleIdx = activeSampleByFabric[fabric.id] ?? 0;
            const activeSample = fabric.sampleColors[sampleIdx] ?? fabric.sampleColors[0];

            const lightboxItems: LightboxItem[] = fabric.sampleColors.map((sample) => ({
              src: sample.photo,
              title: `${fabric.name} · ${sample.name} (Cód. ${sample.code})`,
              subtitle: fabric.subtitle,
              whatsappMsg: `Olá! Gostaria de solicitar orçamento da ${fabric.name} na cor ${sample.name} (Cód. ${sample.code}).`,
            }));

            return (
              <div
                key={fabric.id}
                onClick={() => onSelectFabric(fabric.id)}
                className={`bg-white rounded-xl border overflow-hidden flex flex-col justify-between transition-colors ${
                  isSelected ? 'border-[#1E3A5F] ring-1 ring-[#1E3A5F]/20' : 'border-slate-200'
                }`}
              >
                <div>
                  <PhotoSlot
                    src={activeSample.photo}
                    alt={`${fabric.name} na cor ${activeSample.name} - vista real frente e costas`}
                    aspectClass="aspect-square"
                    fitMode="contain"
                    title={`${fabric.name} · ${activeSample.name}`}
                    specLabel={`${activeSample.name} · Real`}
                    expectedPath={activeSample.photo}
                    onZoom={() => onOpenLightbox(lightboxItems, sampleIdx)}
                  />

                  {/* Faixa de miniaturas reais do tecido */}
                  <div className="px-4 py-3 bg-slate-50 border-y border-slate-200 space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-slate-600">
                      <span className="font-semibold text-slate-800">
                        Cor exibida: {activeSample.name} (Cód. {activeSample.code})
                      </span>
                      <span className="font-mono text-slate-500">
                        {fabric.photoCount} fotos no acervo
                      </span>
                    </div>

                    <div className="grid grid-cols-6 gap-2">
                      {fabric.sampleColors.map((sample, idx) => {
                        const thumbActive = idx === sampleIdx;
                        return (
                          <button
                            key={sample.code}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectFabric(fabric.id);
                              setActiveSampleByFabric((prev) => ({
                                ...prev,
                                [fabric.id]: idx,
                              }));
                            }}
                            aria-label={`Visualizar ${fabric.name} em ${sample.name}`}
                            aria-pressed={thumbActive}
                            title={sample.name}
                            className={`aspect-square rounded-md overflow-hidden border bg-[#E6E8EB] transition-all cursor-pointer ${
                              thumbActive
                                ? 'border-[#0F172A] ring-2 ring-[#0F172A]/25'
                                : 'border-slate-300 opacity-75 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={sample.photo}
                              alt={`${fabric.name} ${sample.name}`}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-contain block"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 space-y-5">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-slate-950">
                        {fabric.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#1E3A5F] mt-1">
                        {fabric.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">{fabric.summary}</p>

                    <div className="space-y-2.5 pt-3 border-t border-slate-200">
                      <ul className="text-xs sm:text-sm text-slate-700 space-y-2">
                        {fabric.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <Check className="w-4 h-4 text-[#1E3A5F] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-1 text-xs text-slate-500">
                      <p>
                        <strong className="font-semibold text-slate-700">Indicação prática:</strong>{' '}
                        {fabric.recommendedSegments}
                      </p>
                      <p>
                        <strong className="font-semibold text-slate-700">Acabamento:</strong>{' '}
                        {fabric.finishingNotes}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href="#cores"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectFabric(fabric.id);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A5F] hover:text-slate-950 hover:underline underline-offset-4"
                  >
                    <span>Ver cartela completa ({fabric.photoCount} fotos)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={getWhatsAppUrl(
                      `Olá! Gostaria de solicitar orçamento de uniformes em ${fabric.name} (referência ${activeSample.name}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#0F172A] hover:bg-[#1E3A5F] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Orçar este tecido</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detalhes técnicos de acabamento e construção */}
        <div className="mt-10 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="mb-6">
            <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-1">
              Construção da Peça
            </p>
            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-950">
              Padrão de gola, costura e apresentação da modelagem adulta.
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FINISHING_HIGHLIGHTS.map((item) => (
              <div key={item.num} className="space-y-1.5">
                <span className="font-mono text-xs font-semibold text-[#1E3A5F] tabular-nums block">
                  {item.num}.
                </span>
                <h4 className="text-sm font-bold text-slate-950 leading-snug">{item.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
