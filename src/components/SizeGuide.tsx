import React from 'react';
import { SIZE_MEASUREMENTS } from '../data/catalog';
import { PhotoSlot } from './PhotoSlot';
import { AlertCircle } from 'lucide-react';

export const SizeGuide: React.FC = () => {
  return (
    <section id="medidas" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-2">
            Guia de Medidas · Linha Adulto
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight text-balance">
            Tabela oficial de medidas (P ao XGG) e critérios de conferência.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Confira as dimensões nominais de Altura (A) e Largura (B) para orientar os colaboradores antes de definir a grade do pedido.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Espaço conectado à pasta /public/images/medidas/ com diagrama técnico como fallback */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col items-center">
            <div className="flex items-center justify-between w-full mb-3 text-xs">
              <span className="font-semibold text-slate-900">Gabarito técnico</span>
              <span className="text-slate-500">Peça plana em superfície reta</span>
            </div>

            <PhotoSlot
              src="/images/medidas/tabela-medidas.webp"
              alt="Guia visual de medidas e tamanhos das camisetas JOTI.style"
              aspectClass="aspect-[4/4.2] rounded-lg border border-slate-200"
              title="Guia de Medidas"
              specLabel="Medidas · P ao XGG"
              expectedPath="/public/images/medidas/tabela-medidas.png"
            >
              <svg
                viewBox="0 0 460 480"
                className="w-full h-full max-h-[320px]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Diagrama técnico mostrando Altura A do ombro até a barra e Largura B de cava a cava"
              >
                <defs>
                  <marker
                    id="arrow-end"
                    viewBox="0 0 10 10"
                    refX="5"
                    refY="5"
                    markerWidth="5"
                    markerHeight="5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F172A" />
                  </marker>
                  <marker
                    id="arrow-start"
                    viewBox="0 0 10 10"
                    refX="5"
                    refY="5"
                    markerWidth="5"
                    markerHeight="5"
                    orient="auto"
                  >
                    <path d="M 8 1.5 L 0 5 L 8 8.5 z" fill="#0F172A" />
                  </marker>
                </defs>

                <path
                  d="M 175 75 Q 230 100 285 75 L 340 92 L 405 150 L 370 190 L 330 160 L 330 380 L 130 380 L 130 160 L 90 190 L 55 150 L 120 92 Z"
                  fill="#FFFFFF"
                  stroke="#0F172A"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />

                <path
                  d="M 175 75 Q 230 100 285 75 Q 230 120 175 75 Z"
                  fill="#F1F5F9"
                  stroke="#0F172A"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />

                <path d="M 120 92 Q 138 126 130 160" stroke="#64748B" strokeWidth="1.5" strokeDasharray="3,2.5" />
                <path d="M 340 92 Q 322 126 330 160" stroke="#64748B" strokeWidth="1.5" strokeDasharray="3,2.5" />
                <line x1="130" y1="365" x2="330" y2="365" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3,2" />

                {/* Cota B: Largura */}
                <line x1="130" y1="155" x2="130" y2="181" stroke="#0F172A" strokeWidth="2.2" />
                <line x1="330" y1="155" x2="330" y2="181" stroke="#0F172A" strokeWidth="2.2" />
                <line
                  x1="134"
                  y1="168"
                  x2="326"
                  y2="168"
                  stroke="#0F172A"
                  strokeWidth="1.8"
                  markerStart="url(#arrow-start)"
                  markerEnd="url(#arrow-end)"
                />
                <rect x="180" y="152" width="100" height="30" rx="6" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="230" y="172" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
                  LARGURA (B)
                </text>

                {/* Cota A: Altura */}
                <line x1="330" y1="88" x2="435" y2="88" stroke="#64748B" strokeWidth="1.2" strokeDasharray="3,3" />
                <line x1="330" y1="380" x2="435" y2="380" stroke="#64748B" strokeWidth="1.2" strokeDasharray="3,3" />
                <line x1="412" y1="88" x2="428" y2="88" stroke="#0F172A" strokeWidth="2.2" />
                <line x1="412" y1="380" x2="428" y2="380" stroke="#0F172A" strokeWidth="2.2" />
                <line
                  x1="420"
                  y1="93"
                  x2="420"
                  y2="375"
                  stroke="#0F172A"
                  strokeWidth="1.8"
                  markerStart="url(#arrow-start)"
                  markerEnd="url(#arrow-end)"
                />
                <g transform="translate(378, 218)">
                  <rect x="0" y="0" width="84" height="32" rx="6" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="42" y="20" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
                    ALTURA (A)
                  </text>
                </g>
              </svg>
            </PhotoSlot>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full text-xs">
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700">
                <span className="font-bold text-slate-950 block mb-1">Altura (A)</span>
                Do ponto mais alto do ombro (junto à gola) até a costura inferior da barra.
              </div>
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700">
                <span className="font-bold text-slate-950 block mb-1">Largura (B)</span>
                De cava a cava na altura do tórax, cerca de 2 cm abaixo da junção das mangas.
              </div>
            </div>
          </div>

          {/* Tabela + Orientações */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="px-6 py-4 bg-[#0F172A] text-white flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-200">
                  Dimensões Nominais em Centímetros (cm)
                </span>
                <span className="text-xs text-slate-300">P ao XGG</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                      <th scope="col" className="py-3.5 px-6">Tamanho</th>
                      <th scope="col" className="py-3.5 px-6">Altura (A)</th>
                      <th scope="col" className="py-3.5 px-6">Largura (B)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm text-slate-800">
                    {SIZE_MEASUREMENTS.map((m) => (
                      <tr key={m.size} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3.5 px-6 font-display font-bold text-slate-950">
                          {m.size}
                        </td>
                        <td className="py-3.5 px-6 font-medium text-slate-900 tabular-nums">
                          {m.heightCm.toFixed(1).replace('.', ',')} cm
                        </td>
                        <td className="py-3.5 px-6 font-medium text-slate-900 tabular-nums">
                          {m.widthCm.toFixed(1).replace('.', ',')} cm
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 text-xs text-slate-700 flex items-start gap-2.5 leading-relaxed">
                <AlertCircle className="w-4 h-4 text-[#1E3A5F] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-950 font-semibold">Variação natural de confecção:</strong> As medidas das peças de malha (poliéster e algodão) podem apresentar variação técnica natural de até <strong>±1,5 cm a 2,0 cm</strong> devido aos processos de corte, costura e acabamento.
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 divide-y divide-slate-100">
              <div className="pb-4 flex items-start gap-4">
                <span className="font-mono text-xs font-semibold text-[#1E3A5F] pt-0.5 shrink-0">01.</span>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-slate-950">
                    Compare com uma camiseta já usada pelo colaborador
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Peça que o colaborador estenda uma camiseta confortável sobre uma superfície plana e meça a Largura (B) entre as laterais. Esse é o método mais seguro para evitar erros na grade.
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <span className="font-mono text-xs font-semibold text-[#1E3A5F] pt-0.5 shrink-0">02.</span>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-slate-950">
                    Entre dois tamanhos, prefira o maior
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Para rotinas operacionais de limpeza, logística, segurança ou indústria, um caimento menos justo garante maior mobilidade ao longo do turno.
                  </p>
                </div>
              </div>

              <div className="pt-4 flex items-start gap-4">
                <span className="font-mono text-xs font-semibold text-[#1E3A5F] pt-0.5 shrink-0">03.</span>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-slate-950">
                    Comportamento distinto entre os tecidos
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    O poliéster tende a manter estabilidade dimensional após lavagens; o algodão, por ser fibra natural, pode apresentar leve acomodação na primeira lavagem.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
