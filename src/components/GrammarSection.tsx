import React from 'react';
import { Volume2 } from 'lucide-react';
import { AccentCode, GrammarItem, SpeechSpeed } from '../types/curriculum';
import { speakDutch } from '../utils/speech';

interface GrammarSectionProps {
  grammar: GrammarItem[];
  accent: AccentCode;
  speechSpeed: SpeechSpeed;
}

export const GrammarSection: React.FC<GrammarSectionProps> = ({
  grammar,
  accent,
  speechSpeed
}) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-white">Dilbilgisi Notları</h3>
        <p className="text-xs text-slate-400 mt-0.5">
          Bölümün temel cümle kurulumu ve çekim kuralları
        </p>
      </div>

      <div className="divide-y divide-slate-800/80 border border-slate-800 rounded-xl bg-[#0B1120]/70">
        {grammar.map((item) => (
          <article key={item.rule} className="p-5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-display font-semibold text-base text-sky-300">
                {item.rule}
              </h4>
              <button
                type="button"
                onClick={() => speakDutch(item.example, accent, speechSpeed)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Örneği Dinle</span>
              </button>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-[72ch]">
              {item.desc}
            </p>
            <div className="pt-1 text-xs font-mono text-amber-300/95">
              Örnek: {item.example}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
