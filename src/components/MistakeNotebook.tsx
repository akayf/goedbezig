import React from 'react';
import { ArrowRight, CheckCircle2, Trash2, BookOpen } from 'lucide-react';
import { CHAPTERS } from '../data/curriculum';
import { WORKSHOP_COURSES } from '../data/workshopCurriculum';
import { CefrLevel, Chapter, MistakeRecord, StudyTrack } from '../types/curriculum';

interface MistakeNotebookProps {
  mode: 'mistakes' | 'progress';
  activeTrack: StudyTrack;
  courses: Chapter[];
  completedIds: number[];
  masteredWords: string[];
  mistakes: MistakeRecord[];
  onGoToChapter: (chapterId: number, tab: 'vocab' | 'quiz', videoId?: string) => void;
  onDismissMistake: (key: string) => void;
}

const LEVELS: CefrLevel[] = ['A1', 'A2', 'B1', 'B1+'];
const ALL_COURSES: Chapter[] = [...CHAPTERS, ...WORKSHOP_COURSES];

export const MistakeNotebook: React.FC<MistakeNotebookProps> = ({
  mode,
  activeTrack,
  courses,
  completedIds,
  masteredWords,
  mistakes,
  onGoToChapter,
  onDismissMistake
}) => {
  const isWorkshop = activeTrack === 'workshop';
  const unitLabel = isWorkshop ? 'Kurs' : 'Bölüm';
  const trackSubtitle = isWorkshop ? 'Hollandaca Atölyesi · 9 Kurs' : 'A1–B1+ · 14 Bölüm';

  const trackCompletedCount = courses.filter((c) =>
    completedIds.includes(c.id)
  ).length;
  const totalVocabCount = courses.reduce((sum, c) => sum + c.vocab.length, 0);
  const trackMasteredCount = courses.reduce(
    (sum, ch) =>
      sum +
      ch.vocab.filter((v) =>
        masteredWords.includes(`ch${ch.id}:${v.nl.toLowerCase()}`)
      ).length,
    0
  );
  const totalLessonsPercent =
    courses.length > 0
      ? Math.round((trackCompletedCount / courses.length) * 100)
      : 0;

  return (
    <section className="space-y-6">
      <div className="border-b border-slate-800 pb-5 space-y-1.5">
        <p className="text-xs font-medium text-amber-400">
          Kişisel Takip · {trackSubtitle}
        </p>
        <h2 className="font-display text-2xl font-bold text-white">
          {mode === 'mistakes'
            ? 'Hata Defteri ve Yanlış Tekrarı'
            : isWorkshop
              ? 'Atölye İlerlemesi ve Kelime Hakimiyeti'
              : 'Müfredat İlerlemesi ve Kelime Hakimiyeti'}
        </h2>
        <p className="text-sm text-slate-400 max-w-2xl">
          {mode === 'mistakes'
            ? 'Alıştırmalarda yanlış yanıtladığınız sorular burada toplanır. İlgili derse dönüp doğru yanıtladığınızda kayıt otomatik silinir.'
            : 'Tamamladığınız dersler, seviyelere göre dağılımınız ve öğrendiğiniz Hollandaca kalıpların özeti.'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Tamamlanan {unitLabel}</div>
          <div className="font-display text-2xl font-bold text-white tabular-nums">
            {trackCompletedCount} / {courses.length}
          </div>
          <div className="text-xs text-emerald-400 tabular-nums">
            %{totalLessonsPercent} tamamlandı
          </div>
        </div>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Öğrenilen İfade</div>
          <div className="font-display text-2xl font-bold text-white tabular-nums">
            {trackMasteredCount} / {totalVocabCount}
          </div>
          <div className="text-xs text-sky-400">Kelimeler &amp; Kalıplar</div>
        </div>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Tekrar Bekleyen Yanlış</div>
          <div className="font-display text-2xl font-bold text-white tabular-nums">
            {mistakes.length}
          </div>
          <div className="text-xs text-rose-400">
            {mistakes.length === 0 ? 'Tüm sorular temiz' : 'Çözüm bekliyor'}
          </div>
        </div>
      </div>

      {mode === 'progress' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
          <h3 className="font-display text-lg font-semibold text-white">
            CEFR Seviye Bazlı İlerleme
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LEVELS.map((lvl) => {
              const lvlChapters = courses.filter((c) => c.level === lvl);
              if (lvlChapters.length === 0) return null;
              const doneCount = lvlChapters.filter((c) =>
                completedIds.includes(c.id)
              ).length;
              const pct = Math.round((doneCount / lvlChapters.length) * 100);
              return (
                <div
                  key={lvl}
                  className="p-4 rounded-xl bg-[#0B1120] border border-slate-800 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-amber-300">
                      {lvl}
                    </span>
                    <span className="text-xs text-slate-400 tabular-nums">
                      {doneCount} / {lvlChapters.length} {unitLabel.toLowerCase()}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-amber-500 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <h4 className="text-sm font-semibold text-white mb-3">
              {unitLabel} Durumları
            </h4>
            <div className="divide-y divide-slate-800 border border-slate-800 rounded-xl bg-[#0B1120]">
              {courses.map((ch) => {
                const isDone = completedIds.includes(ch.id);
                const chMastered = ch.vocab.filter((v) =>
                  masteredWords.includes(`ch${ch.id}:${v.nl.toLowerCase()}`)
                ).length;
                const displayNumber = ch.id >= 101 ? ch.id - 100 : ch.id;

                return (
                  <div
                    key={ch.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="text-xs text-slate-400 tabular-nums">
                        {unitLabel} {displayNumber} · {ch.level} · {ch.videos.length} video
                      </div>
                      <div className="font-medium text-sm text-white">
                        {ch.title}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs">
                      <span className="text-slate-400 tabular-nums">
                        {chMastered}/{ch.vocab.length} kelime
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-medium ${
                          isDone ? 'text-emerald-300' : 'text-slate-400'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isDone ? 'Tamamlandı' : 'Devam ediyor'}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onGoToChapter(ch.id, 'vocab')}
                        className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 font-medium cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Çalış</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {mode === 'mistakes' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="font-display text-lg font-semibold text-white">
            Kayıtlı Yanlış Sorular ({mistakes.length})
          </h3>

          {mistakes.length === 0 ? (
            <div className="p-8 rounded-xl bg-[#0B1120] border border-slate-800 text-center space-y-2">
              <p className="text-sm text-slate-200 font-medium">
                Şu an hata defterinizde bekleyen soru yok.
              </p>
              <p className="text-xs text-slate-400">
                Alıştırmalarda hata yaptığınızda sorular otomatik olarak buraya eklenir.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-800 border border-slate-800 rounded-xl bg-[#0B1120]">
              {mistakes.map((m) => {
                const ch = ALL_COURSES.find((c) => c.id === m.chapterId);
                const matchedVideo =
                  ch && m.videoId
                    ? ch.videos.find((v) => v.videoId === m.videoId)
                    : undefined;
                const isWorkshopItem = m.chapterId >= 101;
                const labelPrefix = isWorkshopItem
                  ? `Atölye Kurs ${m.chapterId - 100}`
                  : `Bölüm ${m.chapterId}`;

                return (
                  <div
                    key={m.key}
                    className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="text-xs font-medium text-rose-300 tabular-nums">
                        {labelPrefix}
                        {ch ? ` · ${ch.level} · ${ch.title}` : ''}
                        {matchedVideo ? ` · ${matchedVideo.title}` : ''}
                      </div>
                      <div className="text-sm font-medium text-white">{m.q}</div>
                      {m.explanation && (
                        <p className="text-xs text-slate-400">{m.explanation}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onGoToChapter(m.chapterId, 'quiz', m.videoId)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors cursor-pointer"
                      >
                        <span>Soruya Git</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDismissMistake(m.key)}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                        title="Hata kaydını kaldır"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
