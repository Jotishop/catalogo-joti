import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { FabricId, ModelId } from './data/catalog';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesAndApplications } from './components/ServicesAndApplications';
import { CompanyDifferentials } from './components/CompanyDifferentials';
import { PrintModels } from './components/PrintModels';
import { Fabrics } from './components/Fabrics';
import { ColorPalette } from './components/ColorPalette';
import { PricingTable } from './components/PricingTable';
import { SizeGuide } from './components/SizeGuide';
import { MonthlyReplenishment } from './components/MonthlyReplenishment';
import { StepOverview } from './components/StepOverview';
import { ShowcaseGallery } from './components/ShowcaseGallery';
import { Faq } from './components/Faq';
import { CommercialContact } from './components/CommercialContact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ImageLightbox, LightboxItem } from './components/ImageLightbox';

export default function App() {
  const [selectedModel, setSelectedModel] = useState<ModelId>('m2');
  const [selectedFabric, setSelectedFabric] = useState<FabricId>('poliester');
  const [selectedColorCode, setSelectedColorCode] = useState<string>('15'); // Azul Marinho
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxItem[];
    index: number;
  } | null>(null);

  const openLightbox = (items: LightboxItem[], startIndex = 0) => {
    if (!items.length) return;
    setLightboxState({ items, index: startIndex });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans selection:bg-[#0F172A] selection:text-white relative">
        <Navbar />

        <main className="flex-1">
          {/* 01. Primeira Dobra Comercial + Galeria Studio Real */}
          <Hero onOpenLightbox={openLightbox} />

          {/* 02. 4 Segmentos Prioritários com Fotos Reais */}
          <ServicesAndApplications onOpenLightbox={openLightbox} />

          {/* 03. Diferenciais de Fornecimento */}
          <CompanyDifferentials />

          {/* 04. Modelos Oficiais (Modelo 1 e Modelo 2) */}
          <PrintModels
            selectedModel={selectedModel}
            selectedFabric={selectedFabric}
            onSelectModel={setSelectedModel}
            onSelectFabric={setSelectedFabric}
            onOpenLightbox={openLightbox}
          />

          {/* 05. Tecidos (Algodão e Poliéster) e Acabamento */}
          <Fabrics
            selectedFabric={selectedFabric}
            onSelectFabric={setSelectedFabric}
            onOpenLightbox={openLightbox}
          />

          {/* 06. Cartela de 22 Cores com 34 Fotografias Reais */}
          <ColorPalette
            selectedColorCode={selectedColorCode}
            selectedFabric={selectedFabric}
            onSelectColor={setSelectedColorCode}
            onSelectFabric={setSelectedFabric}
            onOpenLightbox={openLightbox}
          />

          {/* 07. Condições Comerciais e Pedido Mínimo (5 peças) */}
          <PricingTable />

          {/* 08. Guia Oficial de Medidas (P ao XGG) + Infográfico 2K */}
          <SizeGuide onOpenLightbox={openLightbox} />

          {/* 09. Padronização e Demonstração Visual de Reposição */}
          <MonthlyReplenishment />

          {/* 10. Processo de Atendimento */}
          <StepOverview />

          {/* 11. Galeria Real Frente e Costas */}
          <ShowcaseGallery onOpenLightbox={openLightbox} />

          {/* 12. Perguntas Frequentes */}
          <Faq />

          {/* 13. Contato Comercial Direto WhatsApp */}
          <CommercialContact />
        </main>

        <Footer />

        <FloatingWhatsApp />

        <ImageLightbox
          items={lightboxState?.items ?? []}
          activeIndex={lightboxState?.index ?? null}
          onClose={() => setLightboxState(null)}
          onChangeIndex={(nextIndex) =>
            setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null))
          }
        />
      </div>
    </MotionConfig>
  );
}
