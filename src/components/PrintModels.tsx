import React from 'react';
import { ModelId, PRINT_MODELS } from '../data/catalog';
import { PhotoSlot } from './PhotoSlot';
import { Check, ArrowRight } from 'lucide-react';

interface PrintModelsProps {
  selectedModel: ModelId;
  onSelectModelForSimulator: (model: ModelId) => void;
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
        className="w-28 h-28 sm:w-32 sm:h-32"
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
          <path
            d="M 65 26 Q 90 42 115 26"
            stroke="#0F172A"
            strokeWidth="1.6"
            fill="none"
          />
        ) : (
          <path
            d="M 65 26 Q 90 31 115 26"
            stroke="#0F172A"
            strokeWidth="1.6"
            fill="none"
          />
        )}

        {/* Área da estampa no peito esquerdo (para vista frontal: lado direito do observador) */}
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
            <text
              x="111"
              y="70"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="6.5"
              fontWeight="700"
            >
              10×10
            </text>
          </g>
        )}

        {/* Área da estampa centralizada nas costas (Modelo 2) */}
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
            <text
              x="90"
              y="73"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="7.5"
              fontWeight="700"
            >
              25×17 cm
            </text>
          </g>
        )}

        {side === 'back' && !hasPrint && (
          <text
            x="90"
            y="92"
            textAnchor="middle"
            fill="#64748B"
            fontSize="8"
            fontWeight="600"
          >
            COSTAS LISAS
          </text>
        )}
      </svg>
      <span className="text-[11px] font-medium text-slate-600">{label}</span>
    </div>
  );
};

export const PrintModels: React.FC<PrintModelsProps> = ({
  selectedModel,
  onSelectModelForSimulator,
}) => {
  return (
    <section id="modelos" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-2">
            Modelos Oficiais de Personalização
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight text-balance">
            Dois modelos claros de aplicação para padronizar sua equipe.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Compare as dimensões de referência de cada modelo nas vistas frontal e traseira e selecione a opção ideal no simulador.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {PRINT_MODELS.map((model) => {
            const isSelected = selectedModel === model.id;
            const isModel2 = model.id === 'm2';

            return (
              <div
                key={model.id}
                className={`bg-slate-50 border rounded-xl overflow-hidden flex flex-col justify-between transition-colors ${
                  isSelected ? 'border-[#1E3A5F]' : 'border-slate-200'
                }`}
              >
                <div>
                  {/* Par de vistas Frente e Costas preparadas para fotos oficiais */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-slate-200 bg-white">
                    <div className="border-b sm:border-b-0 sm:border-r border-slate-200">
                      <PhotoSlot
                        src={model.frontImagePath}
                        alt={`${model.name} - vista frontal com logo 10x10 cm no peito esquerdo`}
                        aspectClass="aspect-[4/3]"
                        title="Vista Frontal"
                        specLabel="Frente · 4:3"
                        expectedPath={`/public${model.frontImagePath}`}
                      >
                        <TechnicalGarmentDiagram
                          side="front"
                          hasPrint={true}
                          label="Peito esquerdo 10 × 10 cm"
                        />
                      </PhotoSlot>
                    </div>

                    <div>
                      <PhotoSlot
                        src={model.backImagePath}
                        alt={`${model.name} - ${model.backSpec}`}
                        aspectClass="aspect-[4/3]"
                        title="Vista Traseira"
                        specLabel="Costas · 4:3"
                        expectedPath={`/public${model.backImagePath}`}
                      >
                        <TechnicalGarmentDiagram
                          side="back"
                          hasPrint={isModel2}
                          label={isModel2 ? 'Costas 25 × 17 cm' : 'Costas totalmente lisas'}
                        />
                      </PhotoSlot>
                    </div>
                  </div>

                  {/* Especificações do modelo */}
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="space-y-1 border-b border-slate-200 pb-4">
                      <span className="text-xs font-semibold text-[#1E3A5F]">
                        {model.codeLabel}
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

                <div className="px-6 py-4 bg-white border-t border-slate-200 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500 font-medium">
                    {isSelected ? 'Selecionado no simulador' : 'Disponível em poliéster e algodão'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectModelForSimulator(model.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0F172A] hover:bg-[#1E3A5F] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Simular {model.codeLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
