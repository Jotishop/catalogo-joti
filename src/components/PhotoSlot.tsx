import React, { useEffect, useMemo, useState } from 'react';
import { Camera, ZoomIn } from 'lucide-react';

interface PhotoSlotProps {
  src: string;
  alt: string;
  aspectClass?: string;
  fitMode?: 'contain' | 'cover';
  title: string;
  specLabel: string;
  expectedPath: string;
  onZoom?: () => void;
  children?: React.ReactNode;
}

const FALLBACK_EXTENSIONS = ['.webp', '.jpg', '.jpeg', '.png'];

/**
 * Exibe fotografias reais sem cortes (object-contain por padrão para preservar frente e costas das peças)
 * e oferece botão opcional de ampliação.
 */
export const PhotoSlot: React.FC<PhotoSlotProps> = ({
  src,
  alt,
  aspectClass = 'aspect-square',
  fitMode = 'contain',
  title,
  specLabel,
  expectedPath,
  onZoom,
  children,
}) => {
  const candidates = useMemo(() => {
    const base = src.replace(/\.(webp|jpg|jpeg|png)$/i, '');
    const list = [src, ...FALLBACK_EXTENSIONS.map((ext) => `${base}${ext}`)];
    return Array.from(new Set(list));
  }, [src]);

  const [candidateIdx, setCandidateIdx] = useState(0);

  useEffect(() => {
    setCandidateIdx(0);
  }, [src]);

  const activeSrc = candidateIdx < candidates.length ? candidates[candidateIdx] : null;

  return (
    <div className={`relative w-full ${aspectClass} bg-[#E6E8EB] overflow-hidden group`}>
      {activeSrc ? (
        <>
          <img
            src={activeSrc}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setCandidateIdx((prev) => prev + 1)}
            className={`w-full h-full block transition-transform duration-300 ${
              fitMode === 'contain' ? 'object-contain' : 'object-cover object-center'
            }`}
          />
          {onZoom && (
            <button
              type="button"
              onClick={onZoom}
              aria-label={`Ampliar imagem: ${title}`}
              className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white/95 hover:bg-white text-slate-900 border border-slate-300 rounded-md text-[11px] font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Ampliar</span>
            </button>
          )}
        </>
      ) : (
        <div className="w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-slate-50 text-slate-700 border border-dashed border-slate-300/90">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>Espaço para foto oficial</span>
            </span>
            <span
              className="font-mono text-[10px] text-slate-400 truncate max-w-[170px]"
              title={expectedPath}
            >
              {specLabel}
            </span>
          </div>

          {children ? (
            <div className="flex-1 flex items-center justify-center py-2 min-h-0">{children}</div>
          ) : (
            <div className="my-auto py-3">
              <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">{title}</p>
              <p className="mt-1 text-[11px] text-slate-500 leading-relaxed">
                Área dimensionada para fotografia real do catálogo JOTI.style.
              </p>
            </div>
          )}

          <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between gap-2 text-[10px] text-slate-400 font-mono">
            <span className="truncate">{expectedPath}</span>
          </div>
        </div>
      )}
    </div>
  );
};
