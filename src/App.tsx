import React, { useState } from 'react';
import { FabricId, GarmentSize, ModelId } from './data/catalog';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesAndApplications } from './components/ServicesAndApplications';
import { CompanyDifferentials } from './components/CompanyDifferentials';
import { PrintModels } from './components/PrintModels';
import { Fabrics } from './components/Fabrics';
import { ColorPalette } from './components/ColorPalette';
import { PricingTable } from './components/PricingTable';
import { BudgetSimulator } from './components/BudgetSimulator';
import { SizeGuide } from './components/SizeGuide';
import { MonthlyReplenishment } from './components/MonthlyReplenishment';
import { StepOverview } from './components/StepOverview';
import { ShowcaseGallery } from './components/ShowcaseGallery';
import { Faq } from './components/Faq';
import { CommercialContact } from './components/CommercialContact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const INITIAL_QUANTITIES: Record<GarmentSize, number> = {
  P: 2,
  M: 8,
  G: 10,
  GG: 5,
  XGG: 0,
};

export default function App() {
  const [selectedModel, setSelectedModel] = useState<ModelId>('m2');
  const [selectedFabric, setSelectedFabric] = useState<FabricId>('poliester');
  const [selectedColorCode, setSelectedColorCode] = useState<string>('15'); // Azul Marinho
  const [quantities, setQuantities] = useState<Record<GarmentSize, number>>(INITIAL_QUANTITIES);

  const scrollToSimulator = () => {
    const el = document.getElementById('simulador');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectModelForSimulator = (model: ModelId) => {
    setSelectedModel(model);
    scrollToSimulator();
  };

  const handleSelectFabricForSimulator = (fabric: FabricId) => {
    setSelectedFabric(fabric);
    scrollToSimulator();
  };

  const handleSelectTierQty = (minQty: number) => {
    // Ajusta a grade para atingir exatamente a faixa clicada mantendo distribuição prática
    const baseG = Math.floor(minQty * 0.4);
    const baseM = Math.floor(minQty * 0.35);
    const baseGG = Math.floor(minQty * 0.15);
    const baseP = Math.max(0, minQty - (baseG + baseM + baseGG));
    setQuantities({
      P: baseP,
      M: baseM,
      G: baseG,
      GG: baseGG,
      XGG: 0,
    });
    scrollToSimulator();
  };

  const handleChangeQuantity = (size: GarmentSize, nextQty: number) => {
    setQuantities((prev) => ({
      ...prev,
      [size]: Math.max(0, nextQty),
    }));
  };

  const handleResetQuantities = () => {
    setQuantities({ P: 0, M: 0, G: 0, GG: 0, XGG: 0 });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans selection:bg-[#0F172A] selection:text-white relative">
      {/* Navegação Principal */}
      <Navbar />

      <main className="flex-1">
        {/* 01. Primeira Dobra (Dores -> Solução -> Ação) */}
        <Hero />

        {/* 02. 4 Segmentos Prioritários */}
        <ServicesAndApplications />

        {/* 03. Diferenciais de Fornecimento */}
        <CompanyDifferentials />

        {/* 04. Modelos Oficiais (Modelo 1 e Modelo 2) */}
        <PrintModels
          selectedModel={selectedModel}
          onSelectModelForSimulator={handleSelectModelForSimulator}
        />

        {/* 05. Tecidos (Poliéster e Algodão) */}
        <Fabrics
          selectedFabric={selectedFabric}
          onSelectFabricForSimulator={handleSelectFabricForSimulator}
        />

        {/* 06. Cartela de 22 Cores (Poliéster e Algodão) */}
        <ColorPalette
          selectedColorCode={selectedColorCode}
          selectedFabric={selectedFabric}
          onSelectColor={setSelectedColorCode}
          onSelectFabric={setSelectedFabric}
          onGoToSimulator={scrollToSimulator}
        />

        {/* 07. Tabela de Preços (Fonte Única) */}
        <PricingTable onSelectTierQty={handleSelectTierQty} />

        {/* 08. Simulador de Orçamento Online */}
        <BudgetSimulator
          selectedModel={selectedModel}
          onChangeModel={setSelectedModel}
          selectedFabric={selectedFabric}
          onChangeFabric={setSelectedFabric}
          selectedColorCode={selectedColorCode}
          onChangeColorCode={setSelectedColorCode}
          quantities={quantities}
          onChangeQuantity={handleChangeQuantity}
          onResetQuantities={handleResetQuantities}
        />

        {/* 09. Guia de Medidas (P ao XGG) */}
        <SizeGuide />

        {/* 10. Padronização e Demonstração Visual de Reposição */}
        <MonthlyReplenishment />

        {/* 11. Processo de Atendimento */}
        <StepOverview />

        {/* 12. Espaços Estruturados para Fotos Reais */}
        <ShowcaseGallery />

        {/* 13. Perguntas Frequentes */}
        <Faq />

        {/* 14. Contato Comercial */}
        <CommercialContact />
      </main>

      {/* Rodapé Oficial */}
      <Footer />

      {/* Botão Discreto de WhatsApp */}
      <FloatingWhatsApp />
    </div>
  );
}
