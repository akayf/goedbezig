import React, { useState, useEffect, useMemo } from 'react';
import { Volume2, ChevronRight, ChevronLeft, CheckCircle2, AlertCircle, Eye } from 'lucide-react';
import { AccentCode, SpeechSpeed, VideoLesson, VocabItem } from '../types/curriculum';
import { normalizeDutchText, speakDutch } from '../utils/speech';

interface DictationSectionProps {
  chapterId: number;
  vocab: VocabItem[];
  videos: VideoLesson[];
  accent: AccentCode;
  speechSpeed: SpeechSpeed;
}

interface WordComparison {
  target: string;
  matched: boolean;
}

export const DictationSection: React.FC<DictationSectionProps> = ({
  chapterId,
  vocab,
  videos,
  accent,
  speechSpeed
}) => {
  const [index, setIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [checkedResult, setCheckedResult] = useState<{
    ok: boolean;
    target: string;
    words: WordComparison[];
  } | null>(null);

  useEffect(() => {
    setIndex(0);
    setUserInput('');
    setShowHint(false);
    setCheckedResult(null);
  }, [chapterId]);

  const list = useMemo(() => {
    const fromVocab = vocab.map((v) => ({
      nl: v.example,
      tr: v.tr,
      word: v.nl,
      source: 'Bölüm Kelimesi'
    }));
    const fromVideos = videos.flatMap((v) =>
      (v.sentences || []).map((s) => ({
        nl: s.nl,
        tr: s.tr,
        word: s.focus || 'Video Cümlesi',
        source: v.title
      }))
    );
    return [...fromVocab, ...fromVideos];
  }, [vocab, videos]);

  const safeIndex = list.length > 0 ? index % list.length : 0;
  const current = list[safeIndex];

  if (!current) return null;

  const firstLetterHint = current.nl
    .split(' ')
    .map((w) => (w.length > 1 ? `${w[0]}${'_'.repeat(Math.min(w.length - 1, 5))}` : w))
    .join(' ');

  const handleCheck = () => {
    const cleanUser = normalizeDutchText(userInput);
    const cleanTarget = normalizeDutchText(current.nl);
    const ok = cleanUser === cleanTarget;

    const userWords = cleanUser.split(' ').filter(Boolean);
    const targetWordsRaw = current.nl.split(' ');
    const words: WordComparison[] = targetWordsRaw.map((rawWord, idx) => {
      const normalizedTarget = normalizeDutchText(rawWord);
      const matched = userWords[idx] === normalizedTarget;
      return { target: rawWord, matched };
    });

    setCheckedResult({ ok, target: current.nl, words });
  };

  const handleStep = (delta: number) => {
    setIndex((prev) => (prev + delta + list.length) % list.length);
    setUserInput('');
    setShowHint(false);
    setCheckedResult(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-white">
            Dinleme &amp; Yazma (Luister &amp; Schrijf)
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Bölüm kelimeleri ve videolarda geçen {list.length} cümleyi dinleyip yazarak pratik yapın
          </p>
        </div>

        <span className="text-xs font-medium text-slate-300 tabular-nums">
          Cümle {safeIndex + 1} / {list.length}
        </span>
      </div>

      <div className="p-5 rounded-xl bg-[#0B1120]/80 border border-slate-800 space-y-4">
        <div className="text-xs text-sky-300 truncate">
          Kaynak: {current.source}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => speakDutch(current.nl, accent, speechSpeed)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors cursor-pointer"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>Cümleyi Dinle</span>
            </button>
            <button
              type="button"
              onClick={() => speakDutch(current.nl, accent, 0.72)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
            >
              <span>Yavaş Dinle (0.72x)</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Önceki</span>
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
            >
              <span>Sonraki</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          <span>
            Odak &amp; anlam ipucu:{' '}
            <strong className="text-slate-200 font-medium">
              {current.word} — {current.tr}
            </strong>
          </span>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-200 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{showHint ? 'Harf İpucunu Gizle' : 'İlk Harf İpucu'}</span>
          </button>
        </div>

        {showHint && (
          <div className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-sky-300">
            {firstLetterHint}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCheck();
            }}
            placeholder="Duyduğun Hollandaca cümleyi yaz..."
            className="flex-1 px-3.5 py-2.5 rounded-lg text-sm bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-amber-400"
          />
          <button
            type="button"
            onClick={handleCheck}
            className="px-4 py-2.5 rounded-lg text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Yazımı Karşılaştır
          </button>
        </div>

        {checkedResult && (
          <div
            className={`p-4 rounded-lg border space-y-2.5 ${
              checkedResult.ok
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                : 'bg-amber-500/10 border-amber-500/30 text-amber-100'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              {checkedResult.ok ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                  <span>Tam isabet! Yazdığın cümle doğru.</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-amber-400" aria-hidden="true" />
                  <span>Kelime kelime karşılaştırma:</span>
                </>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-xs">
              {checkedResult.words.map((w, i) => (
                <span
                  key={`${w.target}-${i}`}
                  className={`px-2 py-1 rounded ${
                    w.matched
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-rose-500/20 text-rose-200'
                  }`}
                >
                  {w.target}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
