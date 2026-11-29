import React, { useMemo, useState } from 'react';
import { X, Volume2, RotateCw, CheckCircle2, ArrowRight } from 'lucide-react';
import { AccentCode, Chapter, SpeechSpeed, StudyTrack } from '../types/curriculum';
import { speakDutch } from '../utils/speech';

interface QuickReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  courses: Chapter[];
  activeTrack: StudyTrack;
  accent: AccentCode;
  speechSpeed: SpeechSpeed;
  masteredWords: string[];
  onMarkMastered: (wordKey: string) => void;
}

export const QuickReviewModal: React.FC<QuickReviewModalProps> = ({
  isOpen,
  onClose,
  courses,
  activeTrack,
  accent,
  speechSpeed,
  masteredWords,
  onMarkMastered
}) => {
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const deck = useMemo(() => {
    const allItems = courses.flatMap((ch) =>
      ch.vocab.map((v) => ({
        chapterId: ch.id,
        level: ch.level,
        chapterTitle: ch.title,
        wordKey: `ch${ch.id}:${v.nl.toLowerCase()}`,
        ...v
      }))
    );

    const unmastered = allItems.filter(
      (item) => !masteredWords.includes(item.wordKey)
    );
    const pool = unmastered.length > 0 ? unmastered : allItems;
    return pool.slice(0, 10);
  }, [courses, masteredWords, isOpen]);

  if (!isOpen || deck.length === 0) return null;

  const current = deck[idx % deck.length];
  const isMastered = masteredWords.includes(current.wordKey);
  const unitLabel =
    activeTrack === 'workshop' || current.chapterId >= 101
      ? `Atölye Kurs ${current.chapterId >= 101 ? current.chapterId - 100 : current.chapterId}`
      : `Bölüm ${current.chapterId}`;

  const handleNext = () => {
    setRevealed(false);
    setIdx((prev) => (prev + 1) % deck.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-review-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-5 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2
              id="quick-review-title"
              className="font-display text-lg font-bold text-white"
            >
              Günün Hızlı Tekrarı
            </h2>
            <p className="text-xs text-slate-400 tabular-nums mt-0.5">
              Kart {(idx % deck.length) + 1} / {deck.length} · {unitLabel} (
              {current.level})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 rounded-xl bg-[#0B1120] border border-slate-800 text-center space-y-4">
          <div className="text-xs text-slate-400">{current.chapterTitle}</div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-amber-300">
            {current.nl}
          </div>

          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => speakDutch(current.nl, accent, speechSpeed)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Dinle ({accent === 'nl-NL' ? 'NL' : 'BE'})</span>
            </button>
            <button
              type="button"
              onClick={() => setRevealed((r) => !r)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{revealed ? 'Anlamı Gizle' : 'Anlamı Göster'}</span>
            </button>
          </div>

          {revealed && (
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <div className="text-base font-semibold text-white">
                {current.tr}
              </div>
              <p className="text-xs text-slate-400 italic">“{current.example}”</p>
              <button
                type="button"
                onClick={() => speakDutch(current.example, accent, speechSpeed)}
                className="text-xs text-sky-300 hover:text-sky-200 cursor-pointer"
              >
                Örnek cümleyi dinle
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onMarkMastered(current.wordKey);
              handleNext();
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>{isMastered ? 'Biliyorum, Geç' : 'Öğrendim & Sonraki'}</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors cursor-pointer"
          >
            <span>Sonraki Kart</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
