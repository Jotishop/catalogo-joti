import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { FabricId, SHOWCASE_ITEMS } from '../data/catalog';
import { PhotoSlot } from './PhotoSlot';
import { LightboxItem } from './ImageLightbox';

interface ShowcaseGalleryProps {
  onOpenLightbox: (items: LightboxItem[], startIndex?: number) => void;
}

export const ShowcaseGallery: React.FC<ShowcaseGalleryProps> = ({ onOpenLightbox }) => {
  const [filter, setFilter] = useState<'all' | FabricId>('all');

  const filteredItems = useMemo(() => {
    if (filter === 'all') return SHOWCASE_ITEMS;
    return SHOWCASE_ITEMS.filter((item) => item.fabric === filter);
  }, [filter]);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      filteredItems.map((item) => ({
        src: item.image,
        title: `${item.fabricLabel} · ${item.colorName} (Cód. ${item.colorCode})`,
        subtitle: item.note,
        whatsappMsg: `Olá! Vi na galeria a camiseta ${item.fabricLabel} na cor ${item.colorName} (Cód. ${item.colorCode}) e gostaria de um orçamento.`,
      })),
    [filteredItems]
  );

  const filterTabs: { id: 'all' | FabricId; label: string }[] = [
    { id: 'all', label: 'Todas' },
    { id: 'algodao', label: 'Algodão' },
    { id: 'poliester', label: 'Poliéster' },
  ];

  return (
    <section id="galeria" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-2">
              Galeria Real Frente e Costas
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight text-balance">
              Fotografias reais das peças base em Algodão e Poliéster.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Todas as imagens abaixo mostram caimento, proporção e vistas frontal e traseira reais das camisetas adultas antes da aplicação da marca da sua empresa.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar galeria por tecido"
            className="inline-flex items-center p-1 bg-white rounded-lg border border-slate-200 self-start md:self-auto shrink-0"
          >
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={active}
                  className={`relative px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'text-white' : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#0F172A] rounded-md"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between"
            >
              <PhotoSlot
                src={item.image}
                alt={`Camiseta ${item.fabricLabel} na cor ${item.colorName} (frente e costas)`}
                aspectClass="aspect-square"
                fitMode="contain"
                title={`${item.fabricLabel} · ${item.colorName}`}
                specLabel={`${item.fabricLabel} · Cód. ${item.colorCode}`}
                expectedPath={item.image}
                onZoom={() => onOpenLightbox(lightboxItems, idx)}
              />

              <div className="p-5 space-y-1.5 flex-1 border-t border-slate-100">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#1E3A5F]">
                  <span>{item.fabricLabel}</span>
                  <span className="font-mono text-slate-500">Cód. {item.colorCode}</span>
                </div>
                <h3 className="font-bold text-slate-950 text-sm sm:text-base leading-snug">
                  {item.colorName}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
