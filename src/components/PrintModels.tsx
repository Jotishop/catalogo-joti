import React from 'react';
import { motion } from 'motion/react';
import { FABRICS, FabricId, ModelId, PRINT_MODELS } from '../data/catalog';
import { getWhatsAppUrl } from '../config/whatsapp';
import { PhotoSlot } from './PhotoSlot';
import { LightboxItem } from './ImageLightbox';
import { Check, MessageSquare } from 'lucide-react';

interface PrintModelsProps {
  selectedModel: ModelId;
  selectedFabric: FabricId;
  onSelectModel: (model: ModelId) => void;
  onSelectFabric: (fabric: FabricId) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex?: number) => void;
}

const TechnicalGarmentDiagram: React.FC<{
  side: 'front' | 'back';
  hasPrint: boolean;
  label: string;
}> = ({ side, hasPrint, label }) => {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg
        viewBox="0 0 180 180"
        className="w-24 h-24 sm:w-28 sm:h-28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M 65 26 Q 90 38 115 26 L 138 34 L 164 58 L 148 76 L 132 62 L 132 154 L 48 154 L 48 62 L 32 76 L 16 58 L 42 34 Z"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {side === 'front' ? (
          <path d="M 65 26 Q 90 42 115 26" stroke="#0F172A" strokeWidth="1.6" fill="none" />
        ) : (
          <path d="M 65 26 Q 90 31 115 26" stroke="#0F172A" strokeWidth="1.6" fill="none" />
        )}

        {side === 'front' && hasPrint && (
          <g>
            <rect
              x="100"
              y="56"
              width="22"
              height="22"
              rx="2"
              fill="#1E3A5F"
              fillOpacity="0.14"
              stroke="#1E3A5F"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <text x="111" y="70" textAnchor="middle" fill="#0F172A" fontSize="6.5" fontWeight="700">
              10×10
            </text>
          </g>
        )}

        {side === 'back' && hasPrint && (
          <g>
            <rect
              x="64"
              y="52"
              width="52"
              height="36"
              rx="2"
              fill="#1E3A5F"
              fillOpacity="0.14"
              stroke="#1E3A5F"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <text x="90" y="73" textAnchor="middle" fill="#0F172A" fontSize="7.5" fontWeight="700">
              25×17 cm
            </text>
          </g>
        )}

        {side === 'back' && !hasPrint && (
          <text x="90" y="92" textAnchor="middle" fill="#64748B" fontSize="8" fontWeight="600">
            COSTAS LISAS
          </text>
        )}
      </svg>
      <span className="text-[11px] font-medium text-slate-700 text-center">{label}</span>
    </div>
  );
};

export const PrintModels: React.FC<PrintModelsProps> = ({
  selectedModel,
  selectedFabric,
  onSelectModel,
  onSelectFabric,
  onOpenLightbox,
}) => {
  const activeFabric = FABRICS.find((f) => f.id === selectedFabric) ?? FABRICS[0];

  const lightboxItems: LightboxItem[] = PRINT_MODELS.map((model) => {
    const photo =
      selectedFabric === 'algodao' ? model.referencePhotoAlgodao : model.referencePhotoPoliester;
    return {
      src: photo,
      title: `${model.name} (${activeFabric.name})`,
      subtitle: `${model.frontSpec} ${model.backSpec}`,
      whatsappMsg: `Olá! Gostaria de solicitar orçamento para o ${model.name} (${model.shortName}) em ${activeFabric.name}.`,
    };
  });

  return (
    <section id="modelos" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-2">
              Modelos Oficiais de Personalização
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight text-balance">
              Dois modelos claros de aplicação para padronizar sua equipe.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Veja abaixo a vista real frente e costas da peça junto ao gabarito técnico de posicionamento. Alterne o tecido para visualizar em Algodão ou Poliéster.
            </p>
          </div>

          <div
            role="group"
            aria-label="Selecionar tecido para os modelos"
            className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto shrink-0"
          >
            {FABRICS.map((f) => {
              const active = selectedFabric === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onSelectFabric(f.id)}
                  aria-pressed={active}
                  className={`relative px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'text-white' : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="models-fabric-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#0F172A] rounded-md"
                    />
                  )}
                  <span className="relative z-10">
                    {f.id === 'algodao' ? 'Algodão' : 'Poliéster'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {PRINT_MODELS.map((model, idx) => {
            const isSelected = selectedModel === model.id;
            const isModel2 = model.id === 'm2';
            const refPhoto =
              selectedFabric === 'algodao'
                ? model.referencePhotoAlgodao
                : model.referencePhotoPoliester;

            return (
              <div
                key={model.id}
                onClick={() => onSelectModel(model.id)}
                className={`bg-slate-50 border rounded-xl overflow-hidden flex flex-col justify-between transition-colors ${
                  isSelected ? 'border-[#1E3A5F] ring-1 ring-[#1E3A5F]/20' : 'border-slate-200'
                }`}
              >
                <div>
                  {/* Fotografia Real Frente + Costas sem recorte */}
                  <PhotoSlot
                    src={refPhoto}
                    alt={`${model.name} em ${activeFabric.name} - fotografia real frente e costas`}
                    aspectClass="aspect-square"
                    fitMode="contain"
                    title={`${model.name} (${activeFabric.name})`}
                    specLabel={selectedFabric === 'algodao' ? 'Algodão · Real' : 'Poliéster · Real'}
                    expectedPath={refPhoto}
                    onZoom={() => onOpenLightbox(lightboxItems, idx)}
                  />

                  {/* Gabarito técnico frente x costas ao lado das especificações */}
                  <div className="bg-white border-y border-slate-200 px-5 py-4 grid grid-cols-2 gap-4 items-center">
                    <div className="border-r border-slate-200 pr-2 flex justify-center">
                      <TechnicalGarmentDiagram
                        side="front"
                        hasPrint={true}
                        label="Frente: Peito esquerdo 10 × 10 cm"
                      />
                    </div>
                    <div className="pl-2 flex justify-center">
                      <TechnicalGarmentDiagram
                        side="back"
                        hasPrint={isModel2}
                        label={
                          isModel2
                            ? 'Costas: Centralizada 25 × 17 cm'
                            : 'Costas totalmente lisas (sem estampa)'
                        }
                      />
                    </div>
                  </div>

                  {/* Especificações do modelo */}
                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="space-y-1 border-b border-slate-200 pb-4">
                      <span className="text-xs font-semibold text-[#1E3A5F]">
                        {model.codeLabel} · Referência visual sem estampa aplicada
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950">
                        {model.name}
                      </h3>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">{model.summary}</p>

                    <ul className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700">
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#1E3A5F] shrink-0 mt-0.5" />
                        <span>
                          <strong className="font-semibold text-slate-900">Frente:</strong>{' '}
                          {model.frontSpec}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#1E3A5F] shrink-0 mt-0.5" />
                        <span>
                          <strong className="font-semibold text-slate-900">Costas:</strong>{' '}
                          {model.backSpec}
                        </span>
                      </li>
                    </ul>

                    <p className="text-xs text-slate-500 pt-1">
                      <strong className="font-semibold text-slate-700">Indicação:</strong>{' '}
                      {model.recommendedFor}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-500 font-medium">
                    Disponível em Algodão e Poliéster · Mín. 5 peças
                  </span>
                  <a
                    href={getWhatsAppUrl(
                      `Olá! Gostaria de solicitar orçamento para o ${model.name} (${model.shortName}) em ${activeFabric.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0F172A] hover:bg-[#1E3A5F] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Orçar {model.codeLabel}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
