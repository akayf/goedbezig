import React, { useState, useEffect, useMemo } from 'react';
import {
  Volume2,
  CheckCircle2,
  XCircle,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { AccentCode, SpeechSpeed, VocabItem } from '../types/curriculum';
import { VOCAB_USAGE_TESTS, VocabUsageChallenge } from '../data/vocabActiveTests';
import { speakDutch } from '../utils/speech';

interface VocabSectionProps {
  chapterId: number;
  vocab: VocabItem[];
  accent: AccentCode;
  speechSpeed: SpeechSpeed;
  masteredWords: string[];
  onToggleMastered: (wordKey: string) => void;
}

type VocabMode = 'list' | 'flashcards' | 'test';

interface CardTestState {
  meaningSelected: string | null;
  meaningCorrect: boolean | null;
  usageSelected: string | null;
  usageCorrect: boolean | null;
}

function deterministicShuffle<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const FALLBACK_MEANINGS = [
  'randevu / buluşma',
  'otobüs durağı',
  'yarın sabah',
  'teşekkür ederim'
];

function buildFallbackUsage(item: VocabItem, chapterVocab: VocabItem[]): VocabUsageChallenge {
  const otherWords = chapterVocab
    .filter((v) => v.nl !== item.nl)
    .map((v) => v.nl)
    .slice(0, 3);
  while (otherWords.length < 3) {
    otherWords.push('misschien');
  }
  const escaped = item.nl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`\\b${escaped}\\b`, 'i');
  const sentenceWithBlank = regex.test(item.example)
    ? item.example.replace(regex, '___')
    : `___ (${item.tr})`;

  return {
    sentenceWithBlank,
    correctUsage: item.nl,
    distractors: [otherWords[0], otherWords[1], otherWords[2]],
    explanation: `"${item.nl}" bu cümlede "${item.tr}" anlamıyla doğru şekilde kullanılır.`
  };
}

export const VocabSection: React.FC<VocabSectionProps> = ({
  chapterId,
  vocab,
  accent,
  speechSpeed,
  masteredWords,
  onToggleMastered
}) => {
  const [mode, setMode] = useState<VocabMode>('list');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Test Modu (Aktif Öğrenme Kartları) state
  const [testIndex, setTestIndex] = useState(0);
  const [testSeed, setTestSeed] = useState(0);
  const [testAnswers, setTestAnswers] = useState<Record<string, CardTestState>>({});

  useEffect(() => {
    setCardIndex(0);
    setFlipped(false);
    setTestIndex(0);
    setTestAnswers({});
  }, [chapterId]);

  const safeIndex = vocab.length > 0 ? cardIndex % vocab.length : 0;
  const activeCard = vocab[safeIndex];
  const getWordKey = (nl: string) => `ch${chapterId}:${nl.toLowerCase()}`;

  const masteredInChapter = vocab.filter((v) =>
    masteredWords.includes(getWordKey(v.nl))
  ).length;

  const handleNextCard = () => {
    setFlipped(false);
    setCardIndex((prev) => (prev + 1) % vocab.length);
  };

  const handlePrevCard = () => {
    setFlipped(false);
    setCardIndex((prev) => (prev - 1 + vocab.length) % vocab.length);
  };

  // Build active test deck for the current chapter
  const activeTestCards = useMemo(() => {
    return vocab.map((item) => {
      const wordKey = getWordKey(item.nl);
      const otherMeanings = vocab
        .filter((v) => v.nl !== item.nl)
        .map((v) => v.tr);

      const distractorMeanings: string[] = [];
      for (const m of [...otherMeanings, ...FALLBACK_MEANINGS]) {
        if (m !== item.tr && !distractorMeanings.includes(m)) {
          distractorMeanings.push(m);
        }
        if (distractorMeanings.length === 3) break;
      }

      const meaningOptions = deterministicShuffle(
        [item.tr, ...distractorMeanings],
        `${wordKey}-meaning-${testSeed}`
      );

      const usageData =
        VOCAB_USAGE_TESTS[wordKey] || buildFallbackUsage(item, vocab);

      const usageOptions = deterministicShuffle(
        [usageData.correctUsage, ...usageData.distractors],
        `${wordKey}-usage-${testSeed}`
      );

      return {
        wordKey,
        item,
        meaningOptions,
        usageData,
        usageOptions
      };
    });
  }, [chapterId, vocab, testSeed]);

  const safeTestIndex =
    activeTestCards.length > 0 ? testIndex % activeTestCards.length : 0;
  const currentTestCard = activeTestCards[safeTestIndex];
  const currentTestState: CardTestState = currentTestCard
    ? testAnswers[currentTestCard.wordKey] || {
        meaningSelected: null,
        meaningCorrect: null,
        usageSelected: null,
        usageCorrect: null
      }
    : {
        meaningSelected: null,
        meaningCorrect: null,
        usageSelected: null,
        usageCorrect: null
      };

  const totalStepsCount = activeTestCards.length * 2;
  const completedStepsCount = activeTestCards.reduce((acc, card) => {
    const st = testAnswers[card.wordKey];
    if (!st) return acc;
    return (
      acc +
      (st.meaningSelected !== null ? 1 : 0) +
      (st.usageSelected !== null ? 1 : 0)
    );
  }, 0);
  const correctStepsCount = activeTestCards.reduce((acc, card) => {
    const st = testAnswers[card.wordKey];
    if (!st) return acc;
    return (
      acc + (st.meaningCorrect ? 1 : 0) + (st.usageCorrect ? 1 : 0)
    );
  }, 0);

  const allCardsDone =
    activeTestCards.length > 0 && completedStepsCount === totalStepsCount;

  const handleSelectMeaning = (option: string) => {
    if (!currentTestCard) return;
    const isCorrect = option === currentTestCard.item.tr;
    const prev = testAnswers[currentTestCard.wordKey] || {
      meaningSelected: null,
      meaningCorrect: null,
      usageSelected: null,
      usageCorrect: null
    };

    const nextState: CardTestState = {
      ...prev,
      meaningSelected: option,
      meaningCorrect: isCorrect
    };

    setTestAnswers((all) => ({
      ...all,
      [currentTestCard.wordKey]: nextState
    }));

    if (
      isCorrect &&
      nextState.usageCorrect &&
      !masteredWords.includes(currentTestCard.wordKey)
    ) {
      onToggleMastered(currentTestCard.wordKey);
    }
  };

  const handleSelectUsage = (option: string) => {
    if (!currentTestCard) return;
    const isCorrect = option === currentTestCard.usageData.correctUsage;
    const prev = testAnswers[currentTestCard.wordKey] || {
      meaningSelected: null,
      meaningCorrect: null,
      usageSelected: null,
      usageCorrect: null
    };

    const nextState: CardTestState = {
      ...prev,
      usageSelected: option,
      usageCorrect: isCorrect
    };

    setTestAnswers((all) => ({
      ...all,
      [currentTestCard.wordKey]: nextState
    }));

    if (
      isCorrect &&
      nextState.meaningCorrect &&
      !masteredWords.includes(currentTestCard.wordKey)
    ) {
      onToggleMastered(currentTestCard.wordKey);
    }
  };

  const handleResetTest = () => {
    setTestAnswers({});
    setTestIndex(0);
    setTestSeed((s) => s + 1);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-white">
            Temel Kelimeler ve Kalıplar
          </h3>
          <p className="text-xs text-slate-400 mt-0.5 tabular-nums">
            {masteredInChapter} / {vocab.length} ifade öğrenildi · Ses aksanı:{' '}
            {accent === 'nl-NL' ? 'Hollanda (NL)' : 'Flaman (BE)'}
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#0B1120] border border-slate-800 self-start">
          <button
            type="button"
            onClick={() => setMode('list')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'list'
                ? 'bg-slate-800 text-amber-300'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Kelime Listesi
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('flashcards');
              setFlipped(false);
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'flashcards'
                ? 'bg-slate-800 text-amber-300'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Kart Pratiği
          </button>
          <button
            type="button"
            onClick={() => setMode('test')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'test'
                ? 'bg-amber-500 text-slate-950'
                : 'text-amber-300 hover:bg-slate-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Test Modu</span>
          </button>
        </div>
      </div>

      {mode === 'list' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {vocab.map((item) => {
            const key = getWordKey(item.nl);
            const isMastered = masteredWords.includes(key);
            return (
              <div
                key={item.nl}
                className={`p-4 rounded-xl border transition-colors flex flex-col justify-between gap-3 ${
                  isMastered
                    ? 'bg-emerald-950/20 border-emerald-500/30'
                    : 'bg-[#0B1120]/80 border-slate-800'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-display font-semibold text-amber-300 text-base">
                      {item.nl}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakDutch(item.nl, accent, speechSpeed)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
                        title="Kelimeyi dinle"
                      >
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Dinle</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => speakDutch(item.example, accent, speechSpeed)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 transition-colors cursor-pointer"
                        title="Örnek cümleyi dinle"
                      >
                        <span>Cümle</span>
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-200">{item.tr}</p>
                  <p className="text-xs text-slate-400 italic">“{item.example}”</p>
                </div>

                <div className="pt-2 border-t border-slate-800/70 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onToggleMastered(key)}
                    className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      isMastered
                        ? 'text-emerald-300 hover:text-emerald-200'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isMastered ? 'Öğrenildi' : 'Öğrendim İşaretle'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {mode === 'flashcards' && activeCard && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
            <span>
              Kart {safeIndex + 1} / {vocab.length}
            </span>
            <span>Çevirmek için karta tıklayın</span>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            className="min-h-[220px] p-6 sm:p-8 rounded-xl bg-[#0B1120] border border-slate-800 hover:border-slate-700 transition-colors flex flex-col items-center justify-center text-center cursor-pointer select-none"
          >
            {!flipped ? (
              <div className="space-y-3">
                <span className="text-xs font-medium text-slate-400">
                  Hollandaca İfade
                </span>
                <div className="font-display text-2xl sm:text-3xl font-bold text-amber-300">
                  {activeCard.nl}
                </div>
                <div className="pt-2 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakDutch(activeCard.nl, accent, speechSpeed);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Telaffuzu Dinle</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3 max-w-lg">
                <span className="text-xs font-medium text-sky-300">
                  Türkçe Anlamı &amp; Örnek
                </span>
                <div className="font-display text-xl sm:text-2xl font-semibold text-white">
                  {activeCard.tr}
                </div>
                <p className="text-sm text-slate-300 italic">
                  “{activeCard.example}”
                </p>
                <div className="pt-2 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakDutch(activeCard.example, accent, speechSpeed);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Örnek Cümleyi Dinle</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevCard}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Önceki</span>
              </button>
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kartı Çevir</span>
              </button>
              <button
                type="button"
                onClick={handleNextCard}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
              >
                <span>Sonraki</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onToggleMastered(getWordKey(activeCard.nl))}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                masteredWords.includes(getWordKey(activeCard.nl))
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {masteredWords.includes(getWordKey(activeCard.nl))
                  ? 'Öğrenildi ✓'
                  : 'Öğrendim İşaretle'}
              </span>
            </button>
          </div>
        </div>
      )}

      {mode === 'test' && currentTestCard && (
        <div className="space-y-4">
          {/* Active Learning Status & Progress Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 tabular-nums">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-amber-300">
                Aktif Öğrenme Kartı {safeTestIndex + 1} / {activeTestCards.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Doğru: {correctStepsCount} / {totalStepsCount}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Tamamlanan: {completedStepsCount} / {totalStepsCount}
              </span>
            </div>

            <button
              type="button"
              onClick={handleResetTest}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Testi Sıfırla</span>
            </button>
          </div>

          {/* Card Stepper Dots / Buttons */}
          <div className="flex flex-wrap gap-1.5">
            {activeTestCards.map((card, i) => {
              const st = testAnswers[card.wordKey];
              const isDoneOk = st?.meaningCorrect && st?.usageCorrect;
              const isCurrent = i === safeTestIndex;
              return (
                <button
                  key={card.wordKey}
                  type="button"
                  onClick={() => setTestIndex(i)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer tabular-nums ${
                    isCurrent
                      ? 'bg-amber-500 text-slate-950 border-amber-400 font-semibold'
                      : isDoneOk
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                        : 'bg-[#0B1120] text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {i + 1}. {card.item.nl}
                </button>
              );
            })}
          </div>

          {/* Active Learning Card Container */}
          <div className="p-5 sm:p-6 rounded-xl bg-[#0B1120] border border-slate-800 space-y-6">
            {/* Card Word Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <div className="text-xs text-slate-400">
                  Hedef Kelime / Kalıp
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-amber-300 mt-0.5">
                  {currentTestCard.item.nl}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    speakDutch(currentTestCard.item.nl, accent, speechSpeed)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Kelimeyi Dinle</span>
                </button>
                {masteredWords.includes(currentTestCard.wordKey) && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Öğrenildi</span>
                  </span>
                )}
              </div>
            </div>

            {/* Step 1: Meaning Selection */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-sky-300">
                1. Anlam Seçimi — Bu ifadenin Türkçe karşılığı hangisidir?
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentTestCard.meaningOptions.map((opt) => {
                  const chosen = currentTestState.meaningSelected === opt;
                  const isAnswer = opt === currentTestCard.item.tr;
                  const answered = currentTestState.meaningSelected !== null;

                  let style =
                    'bg-slate-900 hover:bg-slate-800 border-slate-700/80 text-slate-200';
                  if (answered && isAnswer) {
                    style =
                      'bg-emerald-500/15 border-emerald-500/50 text-emerald-200';
                  } else if (answered && chosen && !isAnswer) {
                    style =
                      'bg-rose-500/15 border-rose-500/50 text-rose-200';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectMeaning(opt)}
                      className={`text-left px-3.5 py-2.5 rounded-lg text-sm border transition-colors cursor-pointer ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {currentTestState.meaningSelected !== null && (
                <div
                  className={`flex items-start gap-2 text-xs p-3 rounded-lg border ${
                    currentTestState.meaningCorrect
                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                      : 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                  }`}
                >
                  {currentTestState.meaningCorrect ? (
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="w-4 h-4 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {currentTestState.meaningCorrect
                      ? `Doğru! "${currentTestCard.item.nl}" = "${currentTestCard.item.tr}".`
                      : `Yanlış. Doğru anlam: "${currentTestCard.item.tr}".`}
                  </span>
                </div>
              )}
            </div>

            {/* Step 2: Contextual Sentence Usage Selection */}
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-semibold text-amber-300">
                  2. Cümle İçi Kullanım — Boşluğa hangi Hollandaca ifade doğru yerleşir?
                </div>
                {currentTestState.usageSelected !== null && (
                  <button
                    type="button"
                    onClick={() =>
                      speakDutch(
                        currentTestCard.item.example,
                        accent,
                        speechSpeed
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tam Cümleyi Dinle</span>
                  </button>
                )}
              </div>

              <div className="px-4 py-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-sm sm:text-base text-amber-100">
                {currentTestCard.usageData.sentenceWithBlank}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentTestCard.usageOptions.map((opt) => {
                  const chosen = currentTestState.usageSelected === opt;
                  const isAnswer =
                    opt === currentTestCard.usageData.correctUsage;
                  const answered = currentTestState.usageSelected !== null;

                  let style =
                    'bg-slate-900 hover:bg-slate-800 border-slate-700/80 text-slate-200';
                  if (answered && isAnswer) {
                    style =
                      'bg-emerald-500/15 border-emerald-500/50 text-emerald-200';
                  } else if (answered && chosen && !isAnswer) {
                    style =
                      'bg-rose-500/15 border-rose-500/50 text-rose-200';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectUsage(opt)}
                      className={`text-left px-3.5 py-2.5 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {currentTestState.usageSelected !== null && (
                <div
                  className={`flex items-start gap-2 text-xs p-3 rounded-lg border ${
                    currentTestState.usageCorrect
                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                      : 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                  }`}
                >
                  {currentTestState.usageCorrect ? (
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="w-4 h-4 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="space-y-1">
                    <div>
                      {currentTestState.usageCorrect
                        ? `Doğru kullanım! ${currentTestCard.usageData.explanation}`
                        : `Doğru kullanım: "${currentTestCard.usageData.correctUsage}". ${currentTestCard.usageData.explanation}`}
                    </div>
                    <div className="text-slate-300 italic">
                      Tam cümle: “{currentTestCard.item.example}”
                    </div>
                  </div>
                </div>
              )}
            </div>

            {currentTestState.meaningCorrect && currentTestState.usageCorrect && (
              <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-300">
                <span className="font-medium">
                  Bu karttaki hem anlam hem cümle kullanımı başarıyla tamamlandı!
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setTestIndex((prev) => (prev + 1) % activeTestCards.length)
                  }
                  className="inline-flex items-center gap-1 font-semibold text-amber-400 hover:text-amber-300 cursor-pointer"
                >
                  <span>Sonraki Karta Geç</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Card Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setTestIndex(
                    (prev) =>
                      (prev - 1 + activeTestCards.length) %
                      activeTestCards.length
                  )
                }
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Önceki Kart</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setTestIndex((prev) => (prev + 1) % activeTestCards.length)
                }
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
              >
                <span>Sonraki Kart</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {allCardsDone && (
              <div className="text-xs font-semibold text-emerald-300 tabular-nums">
                Bölüm Testi Tamamlandı: {correctStepsCount} / {totalStepsCount}{' '}
                doğru!
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
