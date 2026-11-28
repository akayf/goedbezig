import React from 'react';

export type AcademyView = 'curriculum' | 'pronunciation' | 'mistakes' | 'progress';

interface HeaderBarProps {
  activeView: AcademyView;
  onSelectView: (view: AcademyView) => void;
  onOpenQuickReview: () => void;
}

const NAV_ITEMS: Array<{ id: AcademyView; label: string }> = [
  { id: 'curriculum', label: 'Müfredat' },
  { id: 'pronunciation', label: 'Telaffuz' },
  { id: 'mistakes', label: 'Hata Defteri' },
  { id: 'progress', label: 'İlerleme' }
];

export const HeaderBar: React.FC<HeaderBarProps> = ({
  activeView,
  onSelectView,
  onOpenQuickReview
}) => {
  return (
    <header className="border-b border-slate-800/80 bg-[#0B1120]/95 backdrop-blur-sm">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectView('curriculum');
          }}
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          Goed Bezig NL
        </a>

        <nav
          aria-label="Ana gezinme"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-amber-400 underline underline-offset-8 decoration-2'
                    : 'text-slate-300 hover:text-white hover:underline underline-offset-8 decoration-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenQuickReview}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Hızlı Tekrar
          </button>
        </div>
      </div>

      <nav
        aria-label="Mobil gezinme"
        className="flex md:hidden items-center gap-4 px-4 pb-3 overflow-x-auto text-xs font-medium"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                isActive
                  ? 'text-amber-400 underline underline-offset-4 decoration-2'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
