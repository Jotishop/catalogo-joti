import React, { useEffect, useMemo, useState } from 'react';
import { Camera } from 'lucide-react';

interface PhotoSlotProps {
  src: string;
  alt: string;
  aspectClass?: string;
  title: string;
  specLabel: string;
  expectedPath: string;
  children?: React.ReactNode;
}

const FALLBACK_EXTENSIONS = ['.webp', '.jpg', '.jpeg', '.png'];

/**
 * Componente preparado para receber as fotografias reais da JOTI.style em /public/images/...
 * Tenta automaticamente .webp, .jpg, .jpeg e .png antes de exibir o guia visual limpo.
 */
export const PhotoSlot: React.FC<PhotoSlotProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  title,
  specLabel,
  expectedPath,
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
    <div className={`relative w-full ${aspectClass} bg-slate-100 overflow-hidden`}>
      {activeSrc ? (
        <img
          src={activeSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setCandidateIdx((prev) => prev + 1)}
          className="w-full h-full object-cover object-center block"
        />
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
