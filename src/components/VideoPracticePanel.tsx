import React, { useState, useEffect } from 'react';
import { Volume2, CheckCircle2, AlertCircle, ListChecks, MessageSquareQuote } from 'lucide-react';
import { AccentCode, SpeechSpeed, VideoLesson } from '../types/curriculum';
import { normalizeDutchText, speakDutch } from '../utils/speech';
import { ExerciseCardList, KeyedQuizItem } from './ExerciseCardList';

interface VideoPracticePanelProps {
  chapterId: number;
  video: VideoLesson;
  accent: AccentCode;
  speechSpeed: SpeechSpeed;
  onRecordMistake: (
    key: string,
    chapterId: number,
    qText: string,
    explanation: string,
    isCorrect: boolean,
    videoId?: string
  ) => void;
}

export const VideoPracticePanel: React.FC<VideoPracticePanelProps> = ({
  chapterId,
  video,
  accent,
  speechSpeed,
  onRecordMistake
}) => {
  const [subTab, setSubTab] = useState<'exercises' | 'sentences'>('exercises');
  const [sentenceInputs, setSentenceInputs] = useState<Record<string, string>>({});
  const [sentenceChecks, setSentenceChecks] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSentenceInputs({});
    setSentenceChecks({});
  }, [video.videoId]);

  const sentences = video.sentences || [];
  const exercises = video.exercises || [];

  const keyedExercises: KeyedQuizItem[] = exercises.map((item, idx) => ({
    key: `ch${chapterId}-v${video.videoId}-q${idx}`,
    chapterId,
    videoId: video.videoId,
    idx,
    item
  }));

  if (sentences.length === 0 && exercises.length === 0) {
    return null;
  }

  const handleCheckSentence = (idx: number, targetNl: string) => {
    const id = `${video.videoId}-s${idx}`;
    const ok =
      normalizeDutchText(sentenceInputs[id] || '') ===
      normalizeDutchText(targetNl);
    setSentenceChecks((prev) => ({ ...prev, [id]: ok }));
  };

  return (
    <div className="pt-4 border-t border-slate-800/80 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="space-y-1">
          <div className="text-xs font-medium text-amber-400">
            Seçili Video İçeriği · {video.title}
          </div>
          {video.summary && (
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
              {video.summary}
            </p>
          )}
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0B1120] border border-slate-800 self-start shrink-0">
          <button
            type="button"
            onClick={() => setSubTab('exercises')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
              subTab === 'exercises'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <ListChecks className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Video Alıştırmaları ({exercises.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('sentences')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
              subTab === 'sentences'
                ? 'bg-sky-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <MessageSquareQuote className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Videodaki Cümleler ({sentences.length})</span>
          </button>
        </div>
      </div>

      {subTab === 'exercises' ? (
        <ExerciseCardList
          resetScopeKey={`${chapterId}-${video.videoId}`}
          items={keyedExercises}
          accent={accent}
          speechSpeed={speechSpeed}
          onRecordMistake={onRecordMistake}
        />
      ) : (
        <div className="divide-y divide-slate-800 border border-slate-800 rounded-xl bg-[#0B1120]/80">
          {sentences.map((s, idx) => {
            const sKey = `${video.videoId}-s${idx}`;
            const checkState = sentenceChecks[sKey];
            const hasChecked = typeof checkState === 'boolean';

            return (
              <div key={sKey} className="p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div className="space-y-1">
                    {s.focus && (
                      <div className="text-xs font-mono text-sky-300">
                        Odak yapı: {s.focus}
                      </div>
                    )}
                    <div className="font-display font-semibold text-base text-white">
                      {s.nl}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-400">
                      {s.tr}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => speakDutch(s.nl, accent, speechSpeed)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Dinle</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => speakDutch(s.nl, accent, 0.72)}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
                    >
                      Yavaş
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={sentenceInputs[sKey] || ''}
                    onChange={(e) =>
                      setSentenceInputs((prev) => ({
                        ...prev,
                        [sKey]: e.target.value
                      }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleCheckSentence(idx, s.nl);
                    }}
                    placeholder="Bu cümleyi bakmadan veya dinleyerek yazıp test et..."
                    className="flex-1 px-3 py-1.5 rounded-lg text-xs bg-slate-900 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
                  />
                  <button
                    type="button"
                    onClick={() => handleCheckSentence(idx, s.nl)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Yazımı Test Et
                  </button>
                </div>

                {hasChecked && (
                  <div
                    className={`flex items-center gap-1.5 text-xs ${
                      checkState ? 'text-emerald-300' : 'text-rose-300'
                    }`}
                  >
                    {checkState ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Doğru yazdınız!</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          Hedef: <span className="font-mono">{s.nl}</span>
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
