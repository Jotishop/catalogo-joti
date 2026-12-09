import React from 'react';
import {
  CATALOG_COLORS,
  FABRICS,
  FabricId,
  getColorImagePath,
} from '../data/catalog';
import { PhotoSlot } from './PhotoSlot';
import { ArrowRight, Check } from 'lucide-react';

interface ColorPaletteProps {
  selectedColorCode: string;
  selectedFabric: FabricId;
  onSelectColor: (code: string) => void;
  onSelectFabric: (fabric: FabricId) => void;
  onGoToSimulator: () => void;
}

export const ColorPalette: React.FC<ColorPaletteProps> = ({
  selectedColorCode,
  selectedFabric,
  onSelectColor,
  onSelectFabric,
  onGoToSimulator,
}) => {
  const activeColor =
    CATALOG_COLORS.find((c) => c.code === selectedColorCode) ?? CATALOG_COLORS[0];
  const activeFabric = FABRICS.find((f) => f.id === selectedFabric) ?? FABRICS[0];
  const activePhotoPath = getColorImagePath(selectedFabric, activeColor);

  return (
    <section id="cores" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-2">
              Cartela Oficial
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight text-balance">
              22 cores disponíveis em Poliéster e Algodão.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Alterne o tecido e selecione qualquer tonalidade abaixo para consultar a referência visual da camiseta e pré-configurar o simulador.
            </p>
          </div>

          {/* Seletor de tecido para pré-visualização da cor */}
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto shrink-0">
            {FABRICS.map((f) => {
              const active = selectedFabric === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onSelectFabric(f.id)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {f.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Grade das 22 Cores */}
          <div className="lg:col-span-8 bg-slate-50 p-5 sm:p-6 rounded-xl border border-slate-200">
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {CATALOG_COLORS.map((color) => {
                const isSelected = color.code === selectedColorCode;
                const isWhite = color.hex.toUpperCase() === '#FFFFFF';

                return (
                  <button
                    key={color.code}
                    type="button"
                    onClick={() => onSelectColor(color.code)}
                    aria-pressed={isSelected}
                    className={`text-left p-2.5 rounded-lg border transition-colors flex flex-col gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A5F] ${
                      isSelected
                        ? 'bg-white border-[#1E3A5F] ring-1 ring-[#1E3A5F]'
                        : 'bg-white border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <div
                      className={`w-full aspect-square rounded-md relative flex items-center justify-center ${
                        isWhite ? 'border border-slate-300' : 'border border-black/10'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    >
                      {isSelected && (
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            color.isDark ? 'bg-white text-slate-950' : 'bg-slate-950 text-white'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>

                    <div className="min-w-0">
                      <span className="text-[10px] font-mono text-slate-500 block">
                        Cód. {color.code}
                      </span>
                      <span
                        className="text-xs font-semibold text-slate-900 truncate block"
                        title={color.name}
                      >
                        {color.name}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
              <p>
                As tonalidades podem apresentar variações sutis conforme o lote da malha e a calibração da tela. A mescla de cores em um mesmo pedido é confirmada no atendimento.
              </p>
              <span className="font-mono text-slate-500 shrink-0 tabular-nums">
                {CATALOG_COLORS.length} cores
              </span>
            </div>
          </div>

          {/* Pré-visualização da cor no tecido selecionado */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between">
            <PhotoSlot
              src={activePhotoPath}
              alt={`Camiseta ${activeFabric.name} na cor ${activeColor.name} (Cód. ${activeColor.code})`}
              aspectClass="aspect-[4/3]"
              title={`${activeFabric.name} · Cód. ${activeColor.code} (${activeColor.name})`}
              specLabel={`${activeFabric.name} · 4:3`}
              expectedPath={`/public${activePhotoPath}`}
            >
              <div className="flex flex-col items-center gap-2 py-2">
                <span
                  className="w-16 h-16 rounded-lg border border-slate-300 shadow-xs"
                  style={{ backgroundColor: activeColor.hex }}
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold text-slate-900 text-center">
                  {activeFabric.name} · {activeColor.name}
                </span>
              </div>
            </PhotoSlot>

            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3">
                <span
                  className="w-8 h-8 rounded-md border border-slate-300 shrink-0"
                  style={{ backgroundColor: activeColor.hex }}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="text-xs text-slate-500 block">
                    Seleção atual ({activeFabric.name})
                  </span>
                  <strong className="text-sm font-bold text-slate-950 block truncate">
                    Cód. {activeColor.code} · {activeColor.name}
                  </strong>
                </div>
              </div>

              <button
                type="button"
                onClick={onGoToSimulator}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#0F172A] hover:bg-[#1E3A5F] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <span>Usar esta cor no simulador</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
