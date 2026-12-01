import { useState } from 'react';
import { Header } from './components/Header';
import { GuideSectionView } from './components/GuideSectionView';
import { CitationGenerator } from './components/CitationGenerator';
import { SOURCE_GUIDES } from './data/apaData';
import { GeneratorSourceType, TabId } from './types/apa';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('libros');
  const [generatorPreset, setGeneratorPreset] = useState<GeneratorSourceType | null>(null);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoToGenerator = (preset: GeneratorSourceType) => {
    setGeneratorPreset(preset);
    setActiveTab('generador');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeGuide = SOURCE_GUIDES.find((g) => g.id === activeTab);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Header activeTab={activeTab} onSelectTab={handleSelectTab} />

      <main className="flex-1 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeTab === 'generador' ? (
          <CitationGenerator presetSource={generatorPreset} />
        ) : activeGuide ? (
          <GuideSectionView
            key={activeGuide.id}
            guide={activeGuide}
            onGoToGenerator={handleGoToGenerator}
          />
        ) : null}
      </main>
    </div>
  );
}
