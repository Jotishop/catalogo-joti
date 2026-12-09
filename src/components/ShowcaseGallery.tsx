import React from 'react';
import { PhotoSlot } from './PhotoSlot';

export const ShowcaseGallery: React.FC = () => {
  const gallerySlots = [
    {
      path: '/images/galeria/exemplo-01.webp',
      title: 'Uniforme Modelo 1 — Vista Frontal',
      desc: 'Espaço reservado para fotografia real demonstrando aplicação no peito esquerdo (10 × 10 cm) e caimento da peça.',
    },
    {
      path: '/images/galeria/exemplo-02.webp',
      title: 'Uniforme Modelo 2 — Vista Traseira',
      desc: 'Espaço reservado para fotografia real demonstrando estampa centralizada nas costas (25 × 17 cm).',
    },
    {
      path: '/images/galeria/exemplo-03.webp',
      title: 'Detalhe de Acabamento e Malha',
      desc: 'Espaço reservado para fotografia aproximada de costura, gola e aplicação da estampa sobre o tecido.',
    },
    {
      path: '/images/galeria/exemplo-04.webp',
      title: 'Equipe Uniformizada em Operação',
      desc: 'Espaço reservado para fotografia real de equipe corporativa utilizando camisetas padronizadas.',
    },
  ];

  return (
    <section id="galeria" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-2">
            Galeria de Apresentação
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight text-balance">
            Espaços preparados para fotografias reais das peças produzidas.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Para manter fidelidade total entre imagem e especificação técnica, esta galeria está configurada para receber as fotos oficiais da JOTI.style sem imagens fictícias.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {gallerySlots.map((slot) => (
            <div
              key={slot.path}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between"
            >
              <PhotoSlot
                src={slot.path}
                alt={slot.title}
                aspectClass="aspect-[4/3]"
                title={slot.title}
                specLabel="4:3 · Galeria"
                expectedPath={`/public${slot.path}`}
              />

              <div className="p-5 space-y-2 flex-1">
                <h3 className="font-bold text-slate-950 text-sm leading-snug">{slot.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{slot.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
