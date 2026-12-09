import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import {
  CATALOG_COLORS,
  FABRICS,
  FabricId,
  getRealPhotoForColor,
} from '../data/catalog';
import { getWhatsAppUrl } from '../config/whatsapp';
import { LightboxItem } from './ImageLightbox';
import { Camera, Check, Info, MessageSquare, ZoomIn } from 'lucide-react';

interface ColorPaletteProps {
  selectedColorCode: string;
  selectedFabric: FabricId;
  onSelectColor: (code: string) => void;
  onSelectFabric: (fabric: FabricId) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex?: number) => void;
}

export const ColorPalette: React.FC<ColorPaletteProps> = ({
  selectedColorCode,
  selectedFabric,
  onSelectColor,
  onSelectFabric,
  onOpenLightbox,
}) => {
  const activeColor =
    CATALOG_COLORS.find((c) => c.code === selectedColorCode) ?? CATALOG_COLORS[0];
  const activeFabric = FABRICS.find((f) => f.id === selectedFabric) ?? FABRICS[0];
  const activeRealPhoto = getRealPhotoForColor(selectedFabric, activeColor.code);

  const fabricRealItems: LightboxItem[] = useMemo(() => {
    return CATALOG_COLORS.map((color) => {
      const photo = getRealPhotoForColor(selectedFabric, color.code);
      if (!photo) return null;
      return {
        src: photo,
        title: `${activeFabric.name} · ${color.name} (Cód. ${color.code})`,
        subtitle: 'Fotografia real de estúdio frente e costas',
        whatsappMsg: `Olá! Gostaria de solicitar orçamento na cor ${color.name} (Cód. ${color.code}) em ${activeFabric.name}.`,
      } as LightboxItem;
    }).filter((item): item is LightboxItem => item !== null);
  }, [selectedFabric, activeFabric.name]);

  const activeLightboxIndex = useMemo(() => {
    if (!activeRealPhoto) return -1;
    return fabricRealItems.findIndex((item) => item.src === activeRealPhoto);
  }, [activeRealPhoto, fabricRealItems]);

  const missingColorsInFabric = useMemo(() => {
    return CATALOG_COLORS.filter(
      (c) => !c.isExtraCollection && !getRealPhotoForColor(selectedFabric, c.code)
    );
  }, [selectedFabric]);

  return (
    <section id="cores" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-2">
              Cartela Oficial com Fotografias Reais
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight text-balance">
              22 cores de catálogo e acervo fotográfico real por tecido.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Alterne entre Poliéster e Algodão e clique em qualquer cor para visualizar a fotografia real frente e costas ou consultar disponibilidade diretamente pelo WhatsApp.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar cartela por tecido"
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
                      layoutId="palette-fabric-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#0F172A] rounded-md"
                    />
                  )}
                  <span className="relative z-10">
                    {f.id === 'algodao' ? 'Algodão' : 'Poliéster'} ({f.photoCount} fotos)
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Grade de Cores */}
          <div className="lg:col-span-7 bg-slate-50 p-5 sm:p-6 rounded-xl border border-slate-200">
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 gap-3">
              {CATALOG_COLORS.map((color) => {
                const isSelected = color.code === selectedColorCode;
                const isWhite = color.hex.toUpperCase() === '#FFFFFF';
                const realPhoto = getRealPhotoForColor(selectedFabric, color.code);
                const hasRealPhoto = Boolean(realPhoto);

                return (
                  <button
                    key={color.code}
                    type="button"
                    onClick={() => onSelectColor(color.code)}
                    aria-pressed={isSelected}
                    className={`text-left p-2.5 rounded-lg border transition-all flex flex-col gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A5F] ${
                      isSelected
                        ? 'bg-white border-[#1E3A5F] ring-1 ring-[#1E3A5F]'
                        : 'bg-white border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <div
                      className={`w-full aspect-square rounded-md relative flex items-center justify-center overflow-hidden ${
                        realPhoto
                          ? 'bg-[#E6E8EB] border border-slate-200'
                          : isWhite
                          ? 'border border-slate-300'
                          : 'border border-black/10'
                      }`}
                      style={!realPhoto ? { backgroundColor: color.hex } : undefined}
                    >
                      {realPhoto ? (
                        <img
                          src={realPhoto}
                          alt={`${activeFabric.name} ${color.name}`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain block"
                        />
                      ) : (
                        <span className="px-1.5 py-0.5 rounded bg-white/90 text-[9px] font-semibold text-slate-700 border border-slate-200">
                          Sem foto
                        </span>
                      )}

                      {isSelected && (
                        <span
                          className={`absolute top-1.5 right-1.5 w-5 h-5 rounded-full flex items-center justify-center shadow-xs ${
                            color.isDark ? 'bg-[#0F172A] text-white' : 'bg-[#0F172A] text-white'
                          }`}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[10px] font-mono text-slate-500">
                          {color.isExtraCollection ? 'Acervo' : `Cód. ${color.code}`}
                        </span>
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-slate-300 shrink-0"
                          style={{ backgroundColor: color.hex }}
                          aria-hidden="true"
                        />
                      </div>
                      <span
                        className="text-xs font-semibold text-slate-900 truncate block"
                        title={color.name}
                      >
                        {color.name}
                      </span>
                      {!hasRealPhoto && (
                        <span className="text-[10px] text-slate-400 block truncate">
                          Foto pendente
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 space-y-2 text-xs text-slate-600">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-[#1E3A5F] shrink-0 mt-0.5" />
                <p>
                  Exibimos apenas fotografias reais do respectivo tecido (sem filtros digitais artificiais).{' '}
                  {missingColorsInFabric.length > 0 && (
                    <span>
                      Em <strong>{selectedFabric === 'poliester' ? 'Poliéster' : 'Algodão'}</strong>, ainda aguardam fotografia oficial:{' '}
                      {missingColorsInFabric.map((c) => `${c.name} (${c.code})`).join(', ')}.
                    </span>
                  )}
                </p>
              </div>
              <p className="text-slate-500">
                As tonalidades podem apresentar variações sutis conforme o lote da malha e calibração da tela.
              </p>
            </div>
          </div>

          {/* Painel Fixo de Visualização da Cor Selecionada */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between lg:sticky lg:top-24">
            <div className="relative aspect-square bg-[#E6E8EB] flex items-center justify-center overflow-hidden">
              {activeRealPhoto ? (
                <>
                  <img
                    src={activeRealPhoto}
                    alt={`Camiseta ${activeFabric.name} na cor ${activeColor.name} (frente e costas)`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain block"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (activeLightboxIndex >= 0) {
                        onOpenLightbox(fabricRealItems, activeLightboxIndex);
                      }
                    }}
                    aria-label={`Ampliar foto ${activeColor.name}`}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 hover:bg-white text-slate-900 border border-slate-300 rounded-md text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Ampliar frente e costas</span>
                  </button>
                </>
              ) : (
                <div className="p-8 text-center space-y-4 max-w-xs">
                  <div
                    className="w-20 h-20 rounded-xl mx-auto border border-slate-300 shadow-xs"
                    style={{ backgroundColor: activeColor.hex }}
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                      <Camera className="w-4 h-4 text-slate-500" />
                      <span>Fotografia real ainda não enviada</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      A cor <strong>{activeColor.name} ({activeColor.code})</strong> ainda está com fotografia pendente para{' '}
                      <strong>{activeFabric.name}</strong>. Consulte disponibilidade real de estoque no WhatsApp.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-5 sm:p-6 space-y-4 border-t border-slate-200">
              <div className="flex items-center gap-3">
                <span
                  className="w-9 h-9 rounded-md border border-slate-300 shrink-0"
                  style={{ backgroundColor: activeColor.hex }}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="text-xs text-slate-500 block">
                    Seleção atual · {activeFabric.name}
                  </span>
                  <strong className="text-base font-bold text-slate-950 block truncate">
                    {activeColor.isExtraCollection ? 'Acervo' : `Cód. ${activeColor.code}`} ·{' '}
                    {activeColor.name}
                  </strong>
                </div>
              </div>

              <a
                href={getWhatsAppUrl(
                  `Olá! Gostaria de verificar disponibilidade e solicitar orçamento na cor ${activeColor.name} (${
                    activeColor.isExtraCollection ? 'acervo' : `Cód. ${activeColor.code}`
                  }) em ${activeFabric.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#0F172A] hover:bg-[#1E3A5F] text-white text-xs font-semibold rounded-lg transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Consultar {activeColor.name} no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
