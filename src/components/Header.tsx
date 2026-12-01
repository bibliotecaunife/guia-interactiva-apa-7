import React, { useState } from 'react';
import {
  BookOpen,
  BookMarked,
  FileText,
  GraduationCap,
  Globe,
  Newspaper,
  BookA,
  Scale,
  Share2,
  Film,
  Quote,
  Table2,
  Bot,
  Wand2,
} from 'lucide-react';
import { TabId } from '../types/apa';

interface TabConfig {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const TABS: TabConfig[] = [
  { id: 'libros', label: 'Libros', icon: BookOpen },
  { id: 'articulos', label: 'Artículo de Revista', icon: FileText },
  { id: 'revista', label: 'Revista', icon: BookMarked },
  { id: 'tesis', label: 'Tesis', icon: GraduationCap },
  { id: 'web', label: 'Página Web', icon: Globe },
  { id: 'noticias', label: 'Noticias en Línea y Periódico Físico', icon: Newspaper },
  { id: 'diccionario', label: 'Diccionario', icon: BookA },
  { id: 'leyes', label: 'Leyes y Normas Legales', icon: Scale },
  { id: 'redes', label: 'Redes Sociales', icon: Share2 },
  { id: 'audiovisual', label: 'Recursos Audiovisuales y Artísticos', icon: Film },
  { id: 'citas_especiales', label: 'Citas Múltiples, Cita de Citas y Entrevistas', icon: Quote },
  { id: 'tablas_figuras', label: 'Tablas y Figuras', icon: Table2 },
  { id: 'ia', label: 'Inteligencia Artificial', icon: Bot },
  { id: 'generador', label: 'Generador de Citas y Referencias APA 7', icon: Wand2 },
];

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, onSelectTab }) => {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[var(--color-hairline)]">
      {/* Institutional top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--color-unife-green)] via-[var(--color-unife-green)] to-[var(--color-unife-gold)]" />

      {/* Brand bar */}
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-6">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-md overflow-hidden bg-[#007A33] shrink-0 border border-[var(--color-unife-green)]/20 flex items-center justify-center">
            {!logoError ? (
              <img
                src="/assets/aistudio/LOGO_UNIFE_db8fb9ed.jpg"
                alt="Logo institucional UNIFÉ"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-white font-bold text-xs tracking-wider">UNIFÉ</span>
            )}
          </div>
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--color-ink)] truncate">
              Manual Interactivo APA 7 - UNIFÉ
            </h1>
            <p className="text-xs text-[var(--color-ink-muted)] truncate hidden sm:block">
              Basado en el Manual de Trabajo de la Dra. Hilda Figueroa (2021)
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4 shrink-0">
          <a
            href="/assets/aistudio/APA_7._Manual_de_trabajo_para_UNIF_-_Dra_Figueroa_998867ec.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[var(--color-unife-green-dark)] hover:underline whitespace-nowrap animate-manual-fade"
            title="Abrir documento fuente en PDF"
          >
            Manual de Trabajo APA7-Dra Hilda Figueroa.pdf
          </a>
        </div>
      </div>

      {/* Responsive top tab menu */}
      <nav
        aria-label="Categorías de fuentes bibliográficas APA 7"
        className="border-t-2 border-b-2 border-[#06421E] bg-[#DCEADF]"
      >
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="flex items-center gap-1.5 overflow-x-auto lg:flex-wrap lg:overflow-visible tabs-scroll py-2"
            role="tablist"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              const isGenerator = tab.id === 'generador';

              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onSelectTab(tab.id)}
                  className={`group relative inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-md border-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06421E] ${
                    isActive
                      ? isGenerator
                        ? 'bg-[#8A6305] text-white border-[#4A3219] shadow-xs'
                        : 'bg-[#06421E] text-white border-[#032611] shadow-xs'
                      : isGenerator
                        ? 'bg-[var(--color-unife-gold-soft)] text-[#6E4D03] border-[#8A6305]/60 hover:bg-[#F4E6C3] hover:border-[#4A3219]'
                        : 'bg-white/90 text-[#06421E] border-[#06421E]/45 hover:bg-[#C6DFCD] hover:border-[#06421E]'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive
                        ? 'text-white'
                        : isGenerator
                          ? 'text-[#8A6305]'
                          : 'text-[#06421E]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
};
