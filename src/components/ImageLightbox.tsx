import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, MessageSquare, X } from 'lucide-react';
import { getWhatsAppUrl } from '../config/whatsapp';

export interface LightboxItem {
  src: string;
  title: string;
  subtitle?: string;
  whatsappMsg?: string;
}

interface ImageLightboxProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;
  const hasMultiple = items.length > 1;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && hasMultiple) {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && hasMultiple) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, hasMultiple, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Ampliação: ${current.title}`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl border border-slate-200 max-w-3xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
          >
            {/* Cabeçalho do Lightbox */}
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4 bg-white">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-slate-950 truncate">
                  {current.title}
                </h3>
                {current.subtitle && (
                  <p className="text-xs text-slate-500 truncate">{current.subtitle}</p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar ampliação"
                className="w-9 h-9 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Área da imagem sem cortes */}
            <div className="relative bg-[#E5E7EB] flex-1 min-h-0 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
              <img
                src={current.src}
                alt={current.title}
                referrerPolicy="no-referrer"
                className="max-h-[62vh] w-auto max-w-full object-contain block rounded"
              />

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                    aria-label="Imagem anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-white/95 hover:bg-white border border-slate-300 shadow-sm flex items-center justify-center text-slate-900 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                    aria-label="Próxima imagem"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-white/95 hover:bg-white border border-slate-300 shadow-sm flex items-center justify-center text-slate-900 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Rodapé do Lightbox com ação para WhatsApp */}
            <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-500 font-mono tabular-nums">
                {hasMultiple ? `${activeIndex + 1} de ${items.length}` : 'Visualização ampliada'}
              </span>

              <a
                href={getWhatsAppUrl(
                  current.whatsappMsg ||
                    `Olá! Vi a peça "${current.title}" no catálogo da JOTI.style e gostaria de solicitar um orçamento.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#0F172A] hover:bg-[#1E3A5F] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Consultar esta peça no WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
