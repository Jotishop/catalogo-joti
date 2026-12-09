import React from 'react';
import { SIZE_GUIDE_IMAGE_PATH, SIZE_MEASUREMENTS } from '../data/catalog';
import { PhotoSlot } from './PhotoSlot';
import { LightboxItem } from './ImageLightbox';
import { AlertCircle } from 'lucide-react';

interface SizeGuideProps {
  onOpenLightbox: (items: LightboxItem[], startIndex?: number) => void;
}

export const SizeGuide: React.FC<SizeGuideProps> = ({ onOpenLightbox }) => {
  const sizeGuideLightbox: LightboxItem[] = [
    {
      src: SIZE_GUIDE_IMAGE_PATH,
      title: 'Tabela Oficial de Medidas — Camiseta Adulta (P ao XGG)',
      subtitle: 'Gabarito frente/costas e dimensões nominais em centímetros',
      whatsappMsg:
        'Olá! Conferi a tabela de medidas (P ao XGG) no site da JOTI.style e gostaria de enviar nossa grade para orçamento.',
    },
  ];

  return (
    <section id="medidas" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-2">
            Guia de Medidas · Linha Adulto
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight text-balance">
            Tabela oficial de medidas (P ao XGG) e critérios de conferência.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Confira o infográfico técnico e as dimensões nominais de Altura e Largura para orientar os colaboradores antes de fechar a grade do pedido.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Infográfico real /public/images/medidas/Tabela_de_medidas_camiseta_adulta_5ad904da_2K.jpg */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col items-center">
            <div className="flex items-center justify-between w-full mb-3 text-xs">
              <span className="font-semibold text-slate-900">Gabarito ilustrado oficial</span>
              <span className="text-slate-500">Peça plana em superfície reta</span>
            </div>

            <div className="w-full rounded-lg overflow-hidden border border-slate-200 bg-white">
              <PhotoSlot
                src={SIZE_GUIDE_IMAGE_PATH}
                alt="Tabela de medidas oficial de camiseta adulta JOTI.style tamanhos P ao XGG"
                aspectClass="aspect-square"
                fitMode="contain"
                title="Tabela de Medidas (P ao XGG)"
                specLabel="Medidas · Adulto"
                expectedPath={SIZE_GUIDE_IMAGE_PATH}
                onZoom={() => onOpenLightbox(sizeGuideLightbox, 0)}
              />
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full text-xs">
              <div className="p-3.5 rounded-lg bg-white border border-slate-200 text-slate-700">
                <span className="font-bold text-slate-950 block mb-1">Altura (A)</span>
                Do ponto mais alto do ombro (junto à gola) até a costura inferior da barra.
              </div>
              <div className="p-3.5 rounded-lg bg-white border border-slate-200 text-slate-700">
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
                  <strong className="text-slate-950 font-semibold">Variação natural de confecção:</strong> As medidas das peças de malha (algodão e poliéster) podem apresentar variação técnica de até <strong>±1,5 cm a 2,0 cm</strong> devido aos processos de corte, costura e acabamento.
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 divide-y divide-slate-200">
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
