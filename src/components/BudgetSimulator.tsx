import React, { useMemo } from 'react';
import {
  CATALOG_COLORS,
  FABRICS,
  FabricId,
  GarmentSize,
  ModelId,
  PRICING_POLICY,
  PRINT_MODELS,
  SIZE_MEASUREMENTS,
  findPricingTier,
} from '../data/catalog';
import { getWhatsAppUrl } from '../config/whatsapp';
import { AlertCircle, MessageSquare, Minus, Plus, RotateCcw } from 'lucide-react';

interface BudgetSimulatorProps {
  selectedModel: ModelId;
  onChangeModel: (model: ModelId) => void;
  selectedFabric: FabricId;
  onChangeFabric: (fabric: FabricId) => void;
  selectedColorCode: string;
  onChangeColorCode: (code: string) => void;
  quantities: Record<GarmentSize, number>;
  onChangeQuantity: (size: GarmentSize, nextQty: number) => void;
  onResetQuantities: () => void;
}

export const BudgetSimulator: React.FC<BudgetSimulatorProps> = ({
  selectedModel,
  onChangeModel,
  selectedFabric,
  onChangeFabric,
  selectedColorCode,
  onChangeColorCode,
  quantities,
  onChangeQuantity,
  onResetQuantities,
}) => {
  const totalQty = useMemo(() => {
    return Object.values(quantities).reduce((acc, val) => acc + val, 0);
  }, [quantities]);

  const activeTier = useMemo(() => findPricingTier(totalQty), [totalQty]);
  const isAboveStandardMax = totalQty > PRICING_POLICY.maxStandardTierQty;
  const isMinimumMet = totalQty >= PRICING_POLICY.minimumReferenceQty;

  const unitPrice = activeTier ? activeTier.unitPrice : null;
  const estimatedSubtotal = unitPrice !== null ? totalQty * unitPrice : 0;

  const modelObj = PRINT_MODELS.find((m) => m.id === selectedModel) ?? PRINT_MODELS[0];
  const fabricObj = FABRICS.find((f) => f.id === selectedFabric) ?? FABRICS[0];
  const colorObj =
    CATALOG_COLORS.find((c) => c.code === selectedColorCode) ?? CATALOG_COLORS[0];

  const xggQty = quantities.XGG || 0;

  const sizeBreakdownText = SIZE_MEASUREMENTS.map((m) => `${m.size}: ${quantities[m.size]}`)
    .filter((_, idx) => quantities[SIZE_MEASUREMENTS[idx].size] > 0)
    .join(', ');

  const formattedUnit =
    unitPrice !== null
      ? unitPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
      : '—';

  const formattedTotal = estimatedSubtotal.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  const whatsappSummary = [
    'Olá! Realizei uma simulação no catálogo da JOTI.style e gostaria de confirmar o orçamento:',
    `- Modelo: ${modelObj.name} (${modelObj.shortName})`,
    `- Tecido: ${fabricObj.name}`,
    `- Cor de referência: Cód. ${colorObj.code} (${colorObj.name})`,
    `- Quantidade total: ${totalQty} peças`,
    `- Grade por tamanho: ${sizeBreakdownText || 'A definir'}`,
    unitPrice !== null
      ? `- Valor unitário de referência: ${formattedUnit} (Faixa ${activeTier?.label}${isAboveStandardMax ? ' — acima de 499 peças sob consulta' : ''})`
      : `- Quantidade abaixo da referência inicial (${PRICING_POLICY.minimumReferenceQty} peças) — verificar disponibilidade`,
    unitPrice !== null ? `- Estimativa base (sem frete): ${formattedTotal}` : '',
    xggQty > 0 ? `- Observação: inclui ${xggQty} unidade(s) XGG (confirmar eventual adicional).` : '',
    'Aguardo confirmação comercial de prazo, arte, frete e pagamento.',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <section id="simulador" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#1E3A5F] mb-2">
            Simulador de Orçamento
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight text-balance">
            Monte a especificação e a grade da sua equipe em segundos.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Selecione modelo, tecido, cor e quantidades por tamanho. O cálculo utiliza exclusivamente a tabela de referência acima e envia seu resumo pronto pelo WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controles do Simulador */}
          <div className="lg:col-span-7 space-y-6 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-7">
            {/* Passo 1: Modelo */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <label className="text-sm font-bold text-slate-950">
                  1. Modelo de personalização
                </label>
                <span className="text-xs text-slate-500">Dimensões padrão JOTI</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PRINT_MODELS.map((m) => {
                  const active = selectedModel === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onChangeModel(m.id)}
                      aria-pressed={active}
                      className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0F172A] text-white border-[#0F172A]'
                          : 'bg-white text-slate-800 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <span className="text-xs font-semibold block">
                        {m.codeLabel}
                      </span>
                      <span className="text-sm font-bold block mt-0.5">{m.shortName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Passo 2: Tecido */}
            <div className="space-y-3 pt-4 border-t border-slate-200">
              <label className="text-sm font-bold text-slate-950 block">
                2. Tecido da camiseta
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FABRICS.map((f) => {
                  const active = selectedFabric === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => onChangeFabric(f.id)}
                      aria-pressed={active}
                      className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0F172A] text-white border-[#0F172A]'
                          : 'bg-white text-slate-800 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <span className="text-sm font-bold block">{f.name}</span>
                      <span
                        className={`text-xs block mt-0.5 ${
                          active ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {f.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Passo 3: Cor */}
            <div className="space-y-3 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="sim-color-select" className="text-sm font-bold text-slate-950">
                  3. Cor de catálogo
                </label>
                <a
                  href="#cores"
                  className="text-xs font-semibold text-[#1E3A5F] hover:underline underline-offset-4"
                >
                  Ver grade visual das 22 cores
                </a>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className="w-10 h-10 rounded-lg border border-slate-300 shrink-0"
                  style={{ backgroundColor: colorObj.hex }}
                  aria-hidden="true"
                />
                <select
                  id="sim-color-select"
                  value={selectedColorCode}
                  onChange={(e) => onChangeColorCode(e.target.value)}
                  className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-900 focus:outline-2 focus:outline-[#1E3A5F]"
                >
                  {CATALOG_COLORS.map((c) => (
                    <option key={c.code} value={c.code}>
                      Cód. {c.code} — {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Passo 4: Grade por tamanho */}
            <div className="space-y-3 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between gap-2">
                <label className="text-sm font-bold text-slate-950">
                  4. Quantidades por tamanho (P ao XGG)
                </label>
                <button
                  type="button"
                  onClick={onResetQuantities}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-950 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Zerar grade</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {SIZE_MEASUREMENTS.map((m) => {
                  const val = quantities[m.size];
                  return (
                    <div
                      key={m.size}
                      className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col items-center gap-2"
                    >
                      <span className="text-xs font-bold text-slate-950">{m.size}</span>

                      <div className="flex items-center gap-1 w-full justify-between">
                        <button
                          type="button"
                          onClick={() => onChangeQuantity(m.size, Math.max(0, val - 1))}
                          aria-label={`Diminuir tamanho ${m.size}`}
                          className="w-8 h-8 rounded border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>

                        <input
                          type="number"
                          min={0}
                          max={9999}
                          aria-label={`Quantidade tamanho ${m.size}`}
                          value={val}
                          onChange={(e) => {
                            const parsed = parseInt(e.target.value, 10);
                            onChangeQuantity(m.size, Number.isNaN(parsed) ? 0 : Math.max(0, parsed));
                          }}
                          className="w-11 text-center text-sm font-bold text-slate-950 tabular-nums focus:outline-none"
                        />

                        <button
                          type="button"
                          onClick={() => onChangeQuantity(m.size, val + 1)}
                          aria-label={`Aumentar tamanho ${m.size}`}
                          className="w-8 h-8 rounded border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Resumo Calculado */}
          <div className="lg:col-span-5 bg-[#0F172A] text-white rounded-xl p-6 sm:p-7 space-y-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="font-display text-lg font-bold text-white">
                Resumo da simulação
              </h3>
              <span className="text-xs font-mono text-slate-300 tabular-nums">
                {totalQty} {totalQty === 1 ? 'peça' : 'peças'}
              </span>
            </div>

            <dl className="space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-400">Modelo</dt>
                <dd className="font-medium text-right text-white">{modelObj.name}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-400">Tecido</dt>
                <dd className="font-medium text-right text-white">{fabricObj.name}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-400">Cor</dt>
                <dd className="font-medium text-right text-white">
                  Cód. {colorObj.code} · {colorObj.name}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-400">Grade</dt>
                <dd className="font-medium text-right text-slate-200 tabular-nums">
                  {sizeBreakdownText || 'Nenhuma peça adicionada'}
                </dd>
              </div>
              <div className="flex justify-between gap-4 pt-3 border-t border-slate-800">
                <dt className="text-slate-400">Faixa aplicada</dt>
                <dd className="font-medium text-right text-white tabular-nums">
                  {activeTier
                    ? isAboveStandardMax
                      ? 'Acima de 499 peças (ref. 200–499)'
                      : activeTier.label
                    : `Abaixo de ${PRICING_POLICY.minimumReferenceQty} peças`}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-400">Valor unitário de referência</dt>
                <dd className="font-bold text-right text-white tabular-nums">{formattedUnit}</dd>
              </div>
            </dl>

            <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 flex items-baseline justify-between gap-4">
              <span className="text-xs font-medium text-slate-300">
                Estimativa base
              </span>
              <span className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {isMinimumMet ? formattedTotal : 'R$ —'}
              </span>
            </div>

            {!isMinimumMet && (
              <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-300 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  A tabela vigente inicia em {PRICING_POLICY.minimumReferenceQty} peças. Adicione mais{' '}
                  {PRICING_POLICY.minimumReferenceQty - totalQty} unidade(s) para calcular ou consulte diretamente nossa equipe.
                </span>
              </div>
            )}

            {isAboveStandardMax && (
              <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-300 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  Para pedidos acima de {PRICING_POLICY.maxStandardTierQty} peças, aplicamos o valor da última faixa apenas como referência. Condições especiais são confirmadas no atendimento.
                </span>
              </div>
            )}

            {xggQty > 0 && (
              <p className="text-xs text-slate-300 leading-relaxed">
                • Inclui {xggQty} unidade(s) XGG. {PRICING_POLICY.xggPendingNote}
              </p>
            )}

            <a
              href={getWhatsAppUrl(whatsappSummary)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white hover:bg-slate-100 text-slate-950 text-sm font-bold rounded-lg transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Enviar simulação pelo WhatsApp</span>
            </a>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              Estimativa baseada na tabela de referência vigente. Prazo de produção, frete para seu CEP, aprovação da arte e condições comerciais são confirmados no WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
