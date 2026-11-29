import React, { useState, useEffect, useMemo } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Search,
  RotateCcw,
  PlayCircle
} from 'lucide-react';
import { CHAPTERS } from './data/curriculum';
import { WORKSHOP_COURSES } from './data/workshopCurriculum';
import {
  AccentCode,
  AppState,
  CefrLevel,
  SpeechSpeed,
  StudyTrack
} from './types/curriculum';
import { HeaderBar, AcademyView } from './components/HeaderBar';
import { VocabSection } from './components/VocabSection';
import { GrammarSection } from './components/GrammarSection';
import { QuizSection } from './components/QuizSection';
import { DictationSection } from './components/DictationSection';
import { PronunciationLab } from './components/PronunciationLab';
import { MistakeNotebook } from './components/MistakeNotebook';
import { QuickReviewModal } from './components/QuickReviewModal';
import { VideoPracticePanel } from './components/VideoPracticePanel';

const STORAGE_KEY = 'goed_bezig_nl_academy_v2';
const LEGACY_STORAGE_KEY = 'goed_bezig_nl_academy_v1';

type StudyTab = 'vocab' | 'grammar' | 'quiz' | 'dictation';
type LevelFilter = 'ALL' | CefrLevel;

function getDatasetForTrack(track: StudyTrack) {
  return track === 'workshop' ? WORKSHOP_COURSES : CHAPTERS;
}

function getDefaultState(): AppState {
  return {
    accent: 'nl-NL',
    speechSpeed: 0.95,
    completedIds: [],
    masteredWords: [],
    mistakes: [],
    activeChapterId: CHAPTERS[0].id,
    activeTrack: 'curriculum',
    activeCurriculumId: CHAPTERS[0].id,
    activeWorkshopId: WORKSHOP_COURSES[0].id
  };
}

function loadInitialState(): AppState {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ||
      localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    const activeTrack: StudyTrack =
      parsed.activeTrack === 'workshop' ? 'workshop' : 'curriculum';
    const dataset = getDatasetForTrack(activeTrack);
    const fallbackId = dataset[0].id;
    const validActiveId = dataset.some((c) => c.id === parsed.activeChapterId)
      ? parsed.activeChapterId
      : fallbackId;

    return {
      ...getDefaultState(),
      ...parsed,
      activeTrack,
      activeChapterId: validActiveId,
      activeCurriculumId: CHAPTERS.some(
        (c) => c.id === parsed.activeCurriculumId
      )
        ? parsed.activeCurriculumId
        : activeTrack === 'curriculum'
          ? validActiveId
          : CHAPTERS[0].id,
      activeWorkshopId: WORKSHOP_COURSES.some(
        (c) => c.id === parsed.activeWorkshopId
      )
        ? parsed.activeWorkshopId
        : activeTrack === 'workshop'
          ? validActiveId
          : WORKSHOP_COURSES[0].id,
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      masteredWords: Array.isArray(parsed.masteredWords)
        ? parsed.masteredWords
        : [],
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : []
    };
  } catch {
    return getDefaultState();
  }
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadInitialState());
  const [activeView, setActiveView] = useState<AcademyView>('curriculum');
  const [activeTab, setActiveTab] = useState<StudyTab>('quiz');
  const [activeVideoId, setActiveVideoId] = useState<string>(() => {
    const initial = loadInitialState();
    const dataset = getDatasetForTrack(initial.activeTrack);
    const ch =
      dataset.find((c) => c.id === initial.activeChapterId) || dataset[0];
    return ch.videoId;
  });
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [quickReviewOpen, setQuickReviewOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const activeDataset = useMemo(
    () => getDatasetForTrack(state.activeTrack),
    [state.activeTrack]
  );

  const activeChapter = useMemo(
    () =>
      activeDataset.find((c) => c.id === state.activeChapterId) ||
      activeDataset[0],
    [activeDataset, state.activeChapterId]
  );

  const availableLevelFilters = useMemo<
    Array<{ id: LevelFilter; label: string }>
  >(() => {
    if (state.activeTrack === 'workshop') {
      return [
        { id: 'ALL', label: 'Tümü' },
        { id: 'A1', label: 'A1' },
        { id: 'A2', label: 'A2' },
        { id: 'B1', label: 'B1' }
      ];
    }
    return [
      { id: 'ALL', label: 'Tümü' },
      { id: 'A1', label: 'A1' },
      { id: 'A2', label: 'A2' },
      { id: 'B1', label: 'B1' },
      { id: 'B1+', label: 'B1+' }
    ];
  }, [state.activeTrack]);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeDataset.filter((ch) => {
      const matchesLevel = levelFilter === 'ALL' || ch.level === levelFilter;
      if (!matchesLevel) return false;
      if (!q) return true;
      const inTitle = ch.title.toLowerCase().includes(q);
      const inVocab = ch.vocab.some(
        (v) =>
          v.nl.toLowerCase().includes(q) || v.tr.toLowerCase().includes(q)
      );
      const inGrammar = ch.grammar.some((g) =>
        g.rule.toLowerCase().includes(q)
      );
      return inTitle || inVocab || inGrammar;
    });
  }, [activeDataset, levelFilter, searchQuery]);

  const activeVideo = useMemo(
    () =>
      activeChapter.videos.find((v) => v.videoId === activeVideoId) ||
      activeChapter.videos[0],
    [activeChapter, activeVideoId]
  );

  const selectTrack = (track: StudyTrack) => {
    const dataset = getDatasetForTrack(track);
    const savedId =
      track === 'workshop' ? state.activeWorkshopId : state.activeCurriculumId;
    const targetChapter =
      dataset.find((c) => c.id === savedId) || dataset[0];

    setState((prev) => ({
      ...prev,
      activeTrack: track,
      activeChapterId: targetChapter.id
    }));
    setActiveVideoId(
      targetChapter.videoId || targetChapter.videos[0]?.videoId || ''
    );
    if (track === 'workshop' && levelFilter === 'B1+') {
      setLevelFilter('ALL');
    }
    setActiveView('curriculum');
  };

  const selectChapter = (
    chapterId: number,
    targetTab?: StudyTab,
    targetVideoId?: string
  ) => {
    const inWorkshop = WORKSHOP_COURSES.some((c) => c.id === chapterId);
    const targetTrack: StudyTrack = inWorkshop ? 'workshop' : 'curriculum';
    const dataset = getDatasetForTrack(targetTrack);
    const ch = dataset.find((c) => c.id === chapterId) || dataset[0];

    setState((prev) => ({
      ...prev,
      activeTrack: targetTrack,
      activeChapterId: ch.id,
      activeCurriculumId:
        targetTrack === 'curriculum' ? ch.id : prev.activeCurriculumId,
      activeWorkshopId:
        targetTrack === 'workshop' ? ch.id : prev.activeWorkshopId
    }));
    setActiveVideoId(
      targetVideoId || ch.videoId || ch.videos[0]?.videoId || ''
    );
    if (targetTrack === 'workshop' && levelFilter === 'B1+') {
      setLevelFilter('ALL');
    }
    if (targetTab) {
      setActiveTab(targetTab);
    }
    setActiveView('curriculum');
  };

  const setAccent = (accent: AccentCode) => {
    setState((prev) => ({ ...prev, accent }));
  };

  const setSpeechSpeed = (speechSpeed: SpeechSpeed) => {
    setState((prev) => ({ ...prev, speechSpeed }));
  };

  const toggleCompleteActiveChapter = () => {
    setState((prev) => {
      const exists = prev.completedIds.includes(activeChapter.id);
      return {
        ...prev,
        completedIds: exists
          ? prev.completedIds.filter((id) => id !== activeChapter.id)
          : [...prev.completedIds, activeChapter.id]
      };
    });
  };

  const toggleMasteredWord = (wordKey: string) => {
    setState((prev) => {
      const exists = prev.masteredWords.includes(wordKey);
      return {
        ...prev,
        masteredWords: exists
          ? prev.masteredWords.filter((k) => k !== wordKey)
          : [...prev.masteredWords, wordKey]
      };
    });
  };

  const markWordMastered = (wordKey: string) => {
    setState((prev) => {
      if (prev.masteredWords.includes(wordKey)) return prev;
      return {
        ...prev,
        masteredWords: [...prev.masteredWords, wordKey]
      };
    });
  };

  const recordMistake = (
    key: string,
    chapterId: number,
    q: string,
    explanation: string,
    isCorrect: boolean,
    videoId?: string
  ) => {
    setState((prev) => {
      if (isCorrect) {
        return {
          ...prev,
          mistakes: prev.mistakes.filter((m) => m.key !== key)
        };
      }
      if (prev.mistakes.some((m) => m.key === key)) {
        return prev;
      }
      return {
        ...prev,
        mistakes: [...prev.mistakes, { key, chapterId, videoId, q, explanation }]
      };
    });
  };

  const dismissMistake = (key: string) => {
    setState((prev) => ({
      ...prev,
      mistakes: prev.mistakes.filter((m) => m.key !== key)
    }));
  };

  const handleConfirmReset = () => {
    const fresh = getDefaultState();
    setState(fresh);
    setActiveVideoId(CHAPTERS[0].videoId);
    setLevelFilter('ALL');
    setSearchQuery('');
    setConfirmingReset(false);
    setActiveView('curriculum');
  };

  const isWorkshop = state.activeTrack === 'workshop';
  const trackCompletedCount = activeDataset.filter((c) =>
    state.completedIds.includes(c.id)
  ).length;
  const isChapterDone = state.completedIds.includes(activeChapter.id);
  const currentChapterIndex = activeDataset.findIndex(
    (c) => c.id === activeChapter.id
  );
  const prevChapter =
    currentChapterIndex > 0 ? activeDataset[currentChapterIndex - 1] : null;
  const nextChapter =
    currentChapterIndex < activeDataset.length - 1
      ? activeDataset[currentChapterIndex + 1]
      : null;

  const formatChapterBadge = (id: number) =>
    isWorkshop ? `Kurs ${id - 100}` : `Bölüm ${id}`;

  return (
    <div id="top" className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col">
      <HeaderBar
        activeView={activeView}
        activeTrack={state.activeTrack}
        onSelectView={setActiveView}
        onSelectTrack={selectTrack}
        onOpenQuickReview={() => setQuickReviewOpen(true)}
      />

      <div className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Workspace Hero, Track Selector & Audio Controls */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 tabular-nums">
              <span className="text-amber-300 font-medium">
                NL &amp; BE (Vlaanderen)
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {isWorkshop ? 'Hollandaca Atölyesi (9 Kurs)' : 'A1–B1+ Müfredat (14 Bölüm)'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-300 font-medium">
                {trackCompletedCount} / {activeDataset.length}{' '}
                {isWorkshop ? 'Kurs' : 'Bölüm'} Tamamlandı
              </span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  state.mistakes.length > 0
                    ? 'text-rose-300 font-medium'
                    : 'text-slate-400'
                }
              >
                {state.mistakes.length} Yanlış
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
              Goed Bezig NL — İnteraktif Hollandaca Akademisi
            </h1>
            <p className="text-sm text-slate-400 max-w-3xl">
              Video dersler, NL/BE sesli telaffuz, kelime kartları, çoklu alıştırmalar,
              dinleme-yazma ve yanlış tekrar modu ile adım adım Hollandaca öğrenin.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Çalışma dizini seçici"
              className="flex rounded-lg bg-[#0B1120] p-1 border border-slate-800"
            >
              <button
                type="button"
                onClick={() => selectTrack('curriculum')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  state.activeTrack === 'curriculum'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                A1–B1+ (14 Bölüm)
              </button>
              <button
                type="button"
                onClick={() => selectTrack('workshop')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  state.activeTrack === 'workshop'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Atölye (9 Kurs)
              </button>
            </div>

            <div
              role="group"
              aria-label="Ses aksanı seçimi"
              className="flex rounded-lg bg-[#0B1120] p-1 border border-slate-800"
            >
              <button
                type="button"
                onClick={() => setAccent('nl-NL')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  state.accent === 'nl-NL'
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                NL Aksanı
              </button>
              <button
                type="button"
                onClick={() => setAccent('nl-BE')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  state.accent === 'nl-BE'
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                BE Flaman
              </button>
            </div>

            <div
              role="group"
              aria-label="Ses hızı seçimi"
              className="flex rounded-lg bg-[#0B1120] p-1 border border-slate-800 tabular-nums"
            >
              {(
                [
                  { rate: 0.72, label: '0.72x' },
                  { rate: 0.95, label: '0.95x' },
                  { rate: 1.12, label: '1.12x' }
                ] as const
              ).map((opt) => (
                <button
                  key={opt.rate}
                  type="button"
                  onClick={() => setSpeechSpeed(opt.rate)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    state.speechSpeed === opt.rate
                      ? 'bg-slate-800 text-sky-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {!confirmingReset ? (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>İlerlemeyi Sıfırla</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-500/15 border border-rose-500/40 text-xs">
                <span className="text-rose-200 font-medium">Sıfırlansın mı?</span>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="px-2 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white font-semibold cursor-pointer"
                >
                  Evet
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingReset(false)}
                  className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                >
                  Vazgeç
                </button>
              </div>
            )}
          </div>
        </section>

        {activeView === 'pronunciation' && (
          <PronunciationLab
            speechSpeed={state.speechSpeed}
            onJumpToChapter3={() => selectChapter(3, 'vocab')}
          />
        )}

        {(activeView === 'mistakes' || activeView === 'progress') && (
          <MistakeNotebook
            mode={activeView}
            activeTrack={state.activeTrack}
            courses={activeDataset}
            completedIds={state.completedIds}
            masteredWords={state.masteredWords}
            mistakes={state.mistakes}
            onGoToChapter={(chId, tab, vid) => selectChapter(chId, tab, vid)}
            onDismissMistake={dismissMistake}
          />
        )}

        {activeView === 'curriculum' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Sidebar: Active Track Chapters / Workshop Courses */}
            <aside className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3.5 lg:sticky lg:top-6">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-sm font-semibold text-slate-200">
                  {isWorkshop
                    ? `Hollandaca Atölyesi (${WORKSHOP_COURSES.length} Kurs)`
                    : `Müfredat (${CHAPTERS.length} Bölüm)`}
                </h2>
                <span className="text-xs text-slate-400 tabular-nums">
                  {filteredChapters.length} gösteriliyor
                </span>
              </div>

              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isWorkshop
                      ? 'Kurs, kelime veya konu ara...'
                      : 'Bölüm, kelime veya konu ara...'
                  }
                  className="w-full pl-9 pr-3 py-2 rounded-lg text-xs bg-[#0B1120] border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div
                role="group"
                aria-label="CEFR seviye filtresi"
                className="flex flex-wrap gap-1 p-1 rounded-lg bg-[#0B1120] border border-slate-800"
              >
                {availableLevelFilters.map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setLevelFilter(lvl.id)}
                    className={`flex-1 px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      levelFilter === lvl.id
                        ? 'bg-slate-800 text-amber-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>

              <div className="space-y-2 max-h-[62vh] overflow-y-auto pr-1 custom-scrollbar">
                {filteredChapters.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-400 border border-slate-800 rounded-xl bg-[#0B1120]">
                    Aramanızla eşleşen {isWorkshop ? 'kurs' : 'bölüm'} bulunamadı.
                  </div>
                ) : (
                  filteredChapters.map((ch) => {
                    const isSelected = ch.id === activeChapter.id;
                    const isDone = state.completedIds.includes(ch.id);
                    const chMistakes = state.mistakes.filter(
                      (m) => m.chapterId === ch.id
                    ).length;

                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => selectChapter(ch.id)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                          isSelected
                            ? 'bg-amber-500/10 border-amber-500/50 text-white'
                            : 'bg-[#0B1120]/70 border-slate-800 hover:border-slate-700 text-slate-300'
                        }`}
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-1.5 text-xs text-slate-400 tabular-nums">
                            <span className="font-semibold text-amber-300">
                              {ch.level}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{formatChapterBadge(ch.id)}</span>
                          </div>
                          <div className="font-semibold text-sm text-white leading-snug">
                            {ch.title}
                          </div>
                          <div className="text-xs text-slate-400">
                            {ch.duration}
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-1 shrink-0 text-xs tabular-nums">
                          {isDone && (
                            <span className="inline-flex items-center gap-1 text-emerald-300 font-medium">
                              <CheckCircle2
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                              <span>Tamam</span>
                            </span>
                          )}
                          {chMistakes > 0 && (
                            <span className="text-rose-300 font-medium">
                              {chMistakes} hata
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </aside>

            {/* Right Main Learning Stage */}
            <main className="lg:col-span-8 space-y-6">
              {/* Video Lesson Theatre */}
              <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-medium text-sky-300 tabular-nums">
                      {activeChapter.level} · {activeChapter.duration} ·{' '}
                      {activeChapter.videos.length} video
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {isWorkshop
                        ? activeChapter.title
                        : `Bölüm ${activeChapter.id}: ${activeChapter.title}`}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={toggleCompleteActiveChapter}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isChapterDone
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {isChapterDone
                          ? 'Tamamlandı ✓'
                          : 'Tamamlandı İşaretle'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Chapter Video Selector */}
                <div className="space-y-2">
                  <div className="text-xs font-medium text-slate-400">
                    {isWorkshop ? 'Kurs Videoları' : 'Bölüm Videoları'}
                  </div>
                  <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
                    {activeChapter.videos.map((v, idx) => {
                      const isActive = v.videoId === activeVideoId;
                      return (
                        <button
                          key={`${v.videoId}-${idx}`}
                          type="button"
                          onClick={() => setActiveVideoId(v.videoId)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors text-left cursor-pointer ${
                            isActive
                              ? 'bg-sky-500 text-slate-950 border-sky-400 font-semibold'
                              : 'bg-[#0B1120] text-slate-300 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <PlayCircle
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="truncate max-w-[260px] sm:max-w-[340px]">
                            {v.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* YouTube Embed */}
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-[#0B1120] border border-slate-800">
                  <iframe
                    key={activeVideoId}
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${activeVideoId}?rel=0`}
                    title={`Goed Bezig NL — ${activeChapter.title}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>

                {/* Video-Specific Sentences & Exercises directly below video */}
                {activeVideo && (
                  <VideoPracticePanel
                    chapterId={activeChapter.id}
                    video={activeVideo}
                    accent={state.accent}
                    speechSpeed={state.speechSpeed}
                    onRecordMistake={recordMistake}
                  />
                )}

                {/* Prev / Next Chapter Controls */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-800/80">
                  <button
                    type="button"
                    disabled={!prevChapter}
                    onClick={() => prevChapter && selectChapter(prevChapter.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-medium py-1.5 transition-colors ${
                      prevChapter
                        ? 'text-slate-300 hover:text-white cursor-pointer'
                        : 'text-slate-600 cursor-not-allowed'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {prevChapter
                        ? `Önceki: ${formatChapterBadge(prevChapter.id)}`
                        : isWorkshop
                          ? 'İlk Kurs'
                          : 'İlk Bölüm'}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={!nextChapter}
                    onClick={() => nextChapter && selectChapter(nextChapter.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-medium py-1.5 transition-colors ${
                      nextChapter
                        ? 'text-amber-400 hover:text-amber-300 cursor-pointer'
                        : 'text-slate-600 cursor-not-allowed'
                    }`}
                  >
                    <span>
                      {nextChapter
                        ? `Sonraki: ${formatChapterBadge(nextChapter.id)}`
                        : isWorkshop
                          ? 'Son Kurs'
                          : 'Son Bölüm'}
                    </span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </section>

              {/* Study Tabs Bar */}
              <div
                role="tablist"
                aria-label="Çalışma sekmeleri"
                className="flex flex-wrap gap-2"
              >
                {(
                  [
                    { id: 'vocab', label: 'Kelimeler & Kalıplar' },
                    { id: 'grammar', label: 'Dilbilgisi' },
                    { id: 'quiz', label: 'İnteraktif Alıştırmalar' },
                    { id: 'dictation', label: 'Dinleme & Yazma' }
                  ] as const
                ).map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Study Tab Panel */}
              <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
                {activeTab === 'vocab' && (
                  <VocabSection
                    chapterId={activeChapter.id}
                    vocab={activeChapter.vocab}
                    accent={state.accent}
                    speechSpeed={state.speechSpeed}
                    masteredWords={state.masteredWords}
                    onToggleMastered={toggleMasteredWord}
                  />
                )}

                {activeTab === 'grammar' && (
                  <GrammarSection
                    grammar={activeChapter.grammar}
                    accent={state.accent}
                    speechSpeed={state.speechSpeed}
                  />
                )}

                {activeTab === 'quiz' && (
                  <QuizSection
                    chapterId={activeChapter.id}
                    quiz={activeChapter.quiz}
                    videos={activeChapter.videos}
                    accent={state.accent}
                    speechSpeed={state.speechSpeed}
                    mistakes={state.mistakes}
                    onRecordMistake={recordMistake}
                  />
                )}

                {activeTab === 'dictation' && (
                  <DictationSection
                    chapterId={activeChapter.id}
                    vocab={activeChapter.vocab}
                    videos={activeChapter.videos}
                    accent={state.accent}
                    speechSpeed={state.speechSpeed}
                  />
                )}
              </section>
            </main>
          </div>
        )}
      </div>

      <footer className="border-t border-slate-800/80 py-5 mt-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>
            Goed Bezig NL video dersleri temel alınarak hazırlanmış interaktif
            Hollandaca çalışma platformu.
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveView('pronunciation')}
              className="hover:text-slate-200 transition-colors cursor-pointer"
            >
              Telaffuz Rehberi
            </button>
            <button
              type="button"
              onClick={() => setActiveView('progress')}
              className="hover:text-slate-200 transition-colors cursor-pointer"
            >
              İlerleme Özeti
            </button>
          </div>
        </div>
      </footer>

      <QuickReviewModal
        isOpen={quickReviewOpen}
        onClose={() => setQuickReviewOpen(false)}
        courses={activeDataset}
        activeTrack={state.activeTrack}
        accent={state.accent}
        speechSpeed={state.speechSpeed}
        masteredWords={state.masteredWords}
        onMarkMastered={markWordMastered}
      />
    </div>
  );
}
