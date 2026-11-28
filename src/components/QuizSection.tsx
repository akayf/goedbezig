import React, { useState, useMemo } from 'react';
import {
  AccentCode,
  MistakeRecord,
  QuizItem,
  SpeechSpeed,
  VideoLesson
} from '../types/curriculum';
import { ExerciseCardList, KeyedQuizItem } from './ExerciseCardList';

interface QuizSectionProps {
  chapterId: number;
  quiz: QuizItem[];
  videos: VideoLesson[];
  accent: AccentCode;
  speechSpeed: SpeechSpeed;
  mistakes: MistakeRecord[];
  onRecordMistake: (
    key: string,
    chapterId: number,
    qText: string,
    explanation: string,
    isCorrect: boolean,
    videoId?: string
  ) => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  chapterId,
  quiz,
  videos,
  accent,
  speechSpeed,
  mistakes,
  onRecordMistake
}) => {
  const [scope, setScope] = useState<'all' | 'core' | 'videos'>('all');
  const [mistakeOnlyMode, setMistakeOnlyMode] = useState(false);

  const allItems = useMemo<KeyedQuizItem[]>(() => {
    const coreItems: KeyedQuizItem[] = quiz.map((item, idx) => ({
      key: `ch${chapterId}-q${idx}`,
      chapterId,
      idx,
      item
    }));

    const videoItems: KeyedQuizItem[] = videos.flatMap((v) =>
      (v.exercises || []).map((item, idx) => ({
        key: `ch${chapterId}-v${v.videoId}-q${idx}`,
        chapterId,
        videoId: v.videoId,
        videoTitle: v.title,
        idx,
        item
      }))
    );

    if (scope === 'core') return coreItems;
    if (scope === 'videos') return videoItems;
    return [...coreItems, ...videoItems].map((entry, globalIdx) => ({
      ...entry,
      idx: globalIdx
    }));
  }, [chapterId, quiz, videos, scope]);

  const chapterMistakesCount = allItems.filter((x) =>
    mistakes.some((m) => m.key === x.key)
  ).length;

  const visibleItems = mistakeOnlyMode
    ? allItems.filter((x) => mistakes.some((m) => m.key === x.key))
    : allItems;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-white">
            Genişletilmiş Alıştırma Seti
          </h3>
          <p className="text-xs text-slate-400 mt-0.5 tabular-nums">
            Bu bölümde toplam {allItems.length} interaktif soru (bölüm testi + video alıştırmaları)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0B1120] border border-slate-800">
            {(
              [
                { id: 'all', label: 'Tümü' },
                { id: 'core', label: 'Bölüm Testi' },
                { id: 'videos', label: 'Video Soruları' }
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setScope(opt.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  scope === opt.id
                    ? 'bg-slate-800 text-amber-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMistakeOnlyMode((m) => !m)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
              mistakeOnlyMode
                ? 'bg-rose-600 text-white border-rose-500'
                : 'bg-[#0B1120] text-rose-300 border-rose-500/40 hover:bg-rose-500/10'
            }`}
          >
            {mistakeOnlyMode
              ? 'Tüm Soruları Göster'
              : `Yanlışları Tekrarla (${chapterMistakesCount})`}
          </button>
        </div>
      </div>

      {visibleItems.length === 0 ? (
        <div className="p-6 rounded-xl bg-[#0B1120] border border-slate-800 text-center space-y-2">
          <p className="text-sm text-slate-300">
            Bu filtrede tekrar edilecek soru bulunmuyor.
          </p>
          <button
            type="button"
            onClick={() => setMistakeOnlyMode(false)}
            className="text-xs font-medium text-amber-400 hover:text-amber-300 cursor-pointer"
          >
            Tüm alıştırmalara dön
          </button>
        </div>
      ) : (
        <ExerciseCardList
          resetScopeKey={`${chapterId}-${scope}`}
          items={visibleItems}
          accent={accent}
          speechSpeed={speechSpeed}
          onRecordMistake={onRecordMistake}
        />
      )}
    </div>
  );
};
