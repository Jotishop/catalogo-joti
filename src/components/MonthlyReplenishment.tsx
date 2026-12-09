import React, { useState } from 'react';
import {
  CATALOG_COLORS,
  COMMERCIAL_RULES,
  FABRICS,
  FabricId,
  GarmentSize,
  ModelId,
  PRINT_MODELS,
  SIZE_MEASUREMENTS,
} from '../data/catalog';
import { getWhatsAppUrl } from '../config/whatsapp';
import { Info, MessageSquare, Minus, Plus } from 'lucide-react';

export const MonthlyReplenishment: React.FC = () => {
  const [demoModel, setDemoModel] = useState<ModelId>('m2');
  const [demoFabric, setDemoFabric] = useState<FabricId>('poliester');
  const [demoColorCode, setDemoColorCode] = useState<string>('15');
  const [demoSizes, setDemoSizes] = useState<Record<GarmentSize, number>>({
    P: 0,
    M: 2,
    G: 2,
    GG: 1,
    XGG: 0,
  });
  const [demoNote, setDemoNote] = useState<string>(
    '2 novos operadores e 1 conferente — manter padrão do pedido anterior'
  );

  const modelObj = PRINT_MODELS.find((m) => m.id === demoModel) ?? PRINT_MODELS[0];
  const fabricObj = FABRICS.find((f) => f.id === demoFabric) ?? FABRICS[0];
  const colorObj =
    CATALOG_COLORS.find((c) => c.code === demoColorCode) ?? CATALOG_COLORS[0];

  const totalDemoQty = Object.values(demoSizes).reduce((acc, q) => acc + q, 0);
  const demoGrade = SIZE_MEASUREMENTS.filter((m) => demoSizes[m.size] > 0)
    .map((m) => `${m.size}: ${demoSizes[m.size]}`)
    .join(', ');

  const whatsappDemoMsg = [
    'Olá! Gostaria de consultar uma reposição de uniformes para novos colaboradores:',
    `- Referência de Modelo: ${modelObj.name}`,
    `- Tecido: ${fabricObj.name}`,
    `- Cor de catálogo: ${colorObj.isExtraCollection ? 'Acervo' : `Cód. ${colorObj.code}`} (${colorObj.name})`,
    `- Quantidade solicitada: ${totalDemoQty} peças (${demoGrade || 'grade a informar'})`,
    demoNote.trim() ? `- Observações: ${demoNote.trim()}` : '',
    `Aguardo retorno comercial (pedido mínimo padrão de ${COMMERCIAL_RULES.minimumOrderQty} peças).`,
  ]
    .filter(Boolean)
    .join('\n');

  const updateDemoSize = (size: GarmentSize, next: number) => {
    setDemoSizes((prev) => ({ ...prev, [size]: Math.max(0, next) }));
  };

  return (
    <section id="reposicao" className="py-16 sm:py-24 bg-[#0F172A] text-white border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold tracking-wide text-slate-400">
              Padronização e Continuidade
            </p>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight text-balance">
              Sua equipe contrata novos funcionários. O padrão do uniforme não se perde.
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Empresas de limpeza, segurança, logística e indústria têm entrada constante de novos colaboradores. Na JOTI.style, organizamos a referência de modelo, tecido, cor e posicionamento de estampa para agilizar futuras reposições sem recomeçar o pedido do zero.
            </p>

            <ul className="space-y-3 pt-3 text-xs sm:text-sm text-slate-300 border-t border-slate-800">
              <li>· Mesma referência de modelo e proporção da logo (10 × 10 cm / 25 × 17 cm).</li>
              <li>· Continuidade na cor de catálogo e na escolha entre Algodão ou Poliéster.</li>
              <li>· Solicitação prática a partir de {COMMERCIAL_RULES.minimumOrderQty} peças pelo WhatsApp.</li>
            </ul>
          </div>

          {/* Demonstração Visual Ilustrativa */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-900">
                Exemplo de organização de reposição
              </span>
              <span className="text-[11px] font-medium text-[#1E3A5F]">
                Demonstração visual ilustrativa · Sem portal/login ativo
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed">
                <Info className="w-4 h-4 text-[#1E3A5F] shrink-0 mt-0.5" />
                <span>
                  Este painel é uma <strong>demonstração visual ilustrativa</strong> de como uma empresa pode organizar modelo, tecido, cor, tamanhos e observações antes de enviar ao nosso atendimento. Não é um sistema de cliente com login ou histórico online automático.
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="demo-model" className="text-xs font-semibold text-slate-700 block mb-1.5">
                    Modelo
                  </label>
                  <select
                    id="demo-model"
                    value={demoModel}
                    onChange={(e) => setDemoModel(e.target.value as ModelId)}
                    className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-900"
                  >
                    {PRINT_MODELS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="demo-fabric" className="text-xs font-semibold text-slate-700 block mb-1.5">
                    Tecido
                  </label>
                  <select
                    id="demo-fabric"
                    value={demoFabric}
                    onChange={(e) => setDemoFabric(e.target.value as FabricId)}
                    className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-900"
                  >
                    {FABRICS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.id === 'algodao' ? 'Algodão' : 'Poliéster'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="demo-color" className="text-xs font-semibold text-slate-700 block mb-1.5">
                    Cor de referência
                  </label>
                  <select
                    id="demo-color"
                    value={demoColorCode}
                    onChange={(e) => setDemoColorCode(e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-900"
                  >
                    {CATALOG_COLORS.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.isExtraCollection ? 'Acervo' : `Cód. ${c.code}`} — {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-700">
                    Quantidades por tamanho (exemplo)
                  </span>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    Total ilustrativo: {totalDemoQty} peças
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {SIZE_MEASUREMENTS.map((m) => (
                    <div
                      key={m.size}
                      className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center gap-1.5"
                    >
                      <span className="text-xs font-bold text-slate-900">{m.size}</span>
                      <div className="flex items-center justify-between w-full gap-1">
                        <button
                          type="button"
                          onClick={() => updateDemoSize(m.size, demoSizes[m.size] - 1)}
                          aria-label={`Reduzir ${m.size} na demonstração`}
                          className="w-7 h-7 rounded bg-white border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold tabular-nums text-slate-950">
                          {demoSizes[m.size]}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateDemoSize(m.size, demoSizes[m.size] + 1)}
                          aria-label={`Aumentar ${m.size} na demonstração`}
                          className="w-7 h-7 rounded bg-white border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="demo-notes" className="text-xs font-semibold text-slate-700 block mb-1.5">
                  Observações ilustrativas do pedido
                </label>
                <textarea
                  id="demo-notes"
                  rows={2}
                  value={demoNote}
                  onChange={(e) => setDemoNote(e.target.value)}
                  className="w-full p-3 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 leading-relaxed focus:outline-2 focus:outline-[#1E3A5F]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-200">
                <span className="text-[11px] text-slate-500">
                  Pedido mínimo padrão de {COMMERCIAL_RULES.minimumOrderQty} peças · Envia os dados direto ao WhatsApp.
                </span>
                <a
                  href={getWhatsAppUrl(whatsappDemoMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0F172A] hover:bg-[#1E3A5F] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Consultar reposição no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
