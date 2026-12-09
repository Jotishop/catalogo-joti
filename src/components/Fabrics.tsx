import React from 'react';
import { FABRICS, FabricId } from '../data/catalog';
import { PhotoSlot } from './PhotoSlot';
import { Check, ArrowRight } from 'lucide-react';

interface FabricsProps {
  selectedFabric: FabricId;
  onSelectFabricForSimulator: (fabric: FabricId) => void;
}

export const Fabrics: React.FC<FabricsProps> = ({
  selectedFabric,
  onSelectFabricForSimulator,
}) => {
  return (
    <section id="tecidos" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-2">
            Especificações de Tecido
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight text-balance">
            Poliéster e Algodão para diferentes exigências operacionais.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Escolha a malha de acordo com a rotina do colaborador, frequência de lavagem e ambiente de trabalho.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {FABRICS.map((fabric) => {
            const isSelected = selectedFabric === fabric.id;

            return (
              <div
                key={fabric.id}
                className={`bg-white rounded-xl border overflow-hidden flex flex-col justify-between transition-colors ${
                  isSelected ? 'border-[#1E3A5F]' : 'border-slate-200'
                }`}
              >
                <div>
                  <PhotoSlot
                    src={fabric.imagePath}
                    alt={`Detalhe do tecido ${fabric.name} para camisetas de uniforme JOTI.style`}
                    aspectClass="aspect-[16/10]"
                    title={`Malha ${fabric.name}`}
                    specLabel="16:10 · Tecido"
                    expectedPath={`/public${fabric.imagePath}`}
                  />

                  <div className="p-6 sm:p-8 space-y-5">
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

                    <p className="text-xs text-slate-500">
                      <strong className="font-semibold text-slate-700">Indicação prática:</strong>{' '}
                      {fabric.recommendedSegments}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    22 cores · Tamanhos P ao XGG
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectFabricForSimulator(fabric.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0F172A] hover:bg-[#1E3A5F] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Escolher {fabric.name}</span>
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
