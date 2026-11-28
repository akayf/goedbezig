import React, { useState, useEffect } from 'react';
import {
  Volume2,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Mic,
  Eye,
  EyeOff
} from 'lucide-react';
import { AccentCode, QuizItem, SpeechSpeed } from '../types/curriculum';
import { normalizeDutchText, speakDutch } from '../utils/speech';

export interface KeyedQuizItem {
  key: string;
  chapterId: number;
  videoId?: string;
  videoTitle?: string;
  idx: number;
  item: QuizItem;
}

interface ExerciseCardListProps {
  resetScopeKey: string;
  items: KeyedQuizItem[];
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

interface FeedbackState {
  ok: boolean;
  message: string;
}

interface SpeechRecognitionResultEventLike {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionResultEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function getSpeechRecognitionConstructor():
  | (new () => SpeechRecognitionLike)
  | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export const ExerciseCardList: React.FC<ExerciseCardListProps> = ({
  resetScopeKey,
  items,
  accent,
  speechSpeed,
  onRecordMistake
}) => {
  const [mcqSelected, setMcqSelected] = useState<Record<string, number>>({});
  const [fillInputs, setFillInputs] = useState<Record<string, string>>({});
  const [orderSelectedIndices, setOrderSelectedIndices] = useState<
    Record<string, number[]>
  >({});
  const [feedbacks, setFeedbacks] = useState<Record<string, FeedbackState>>({});
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [drillShowTr, setDrillShowTr] = useState<Record<string, boolean>>({});
  const [listeningKey, setListeningKey] = useState<string | null>(null);
  const [spokenResults, setSpokenResults] = useState<
    Record<string, { transcript: string; ok: boolean }>
  >({});

  useEffect(() => {
    setFeedbacks({});
    setRevealedAnswers({});
    setSpokenResults({});
  }, [resetScopeKey]);

  const speechRecSupported = Boolean(getSpeechRecognitionConstructor());

  const handleMcqCheck = (
    entry: KeyedQuizItem,
    selectedIdx: number,
    correctIdx: number,
    qText: string,
    explanation: string
  ) => {
    const ok = selectedIdx === correctIdx;
    setMcqSelected((prev) => ({ ...prev, [entry.key]: selectedIdx }));
    setFeedbacks((prev) => ({
      ...prev,
      [entry.key]: {
        ok,
        message: ok ? `Doğru! ${explanation}` : `Yanlış. ${explanation}`
      }
    }));
    onRecordMistake(
      entry.key,
      entry.chapterId,
      qText,
      explanation,
      ok,
      entry.videoId
    );
  };

  const handleFillCheck = (
    entry: KeyedQuizItem,
    answer: string,
    qText: string,
    explanation: string
  ) => {
    const rawVal = fillInputs[entry.key] || '';
    const ok = normalizeDutchText(rawVal) === normalizeDutchText(answer);
    setFeedbacks((prev) => ({
      ...prev,
      [entry.key]: {
        ok,
        message: ok
          ? `Doğru! ${explanation}`
          : `Beklenen yanıt: "${answer}". ${explanation}`
      }
    }));
    onRecordMistake(
      entry.key,
      entry.chapterId,
      qText,
      explanation,
      ok,
      entry.videoId
    );
  };

  const handleAddWordIndex = (key: string, wordIdx: number) => {
    setOrderSelectedIndices((prev) => {
      const current = prev[key] || [];
      if (current.includes(wordIdx)) return prev;
      return { ...prev, [key]: [...current, wordIdx] };
    });
  };

  const handleRemoveWordAtPos = (key: string, pos: number) => {
    setOrderSelectedIndices((prev) => {
      const current = [...(prev[key] || [])];
      current.splice(pos, 1);
      return { ...prev, [key]: current };
    });
  };

  const handleClearOrder = (key: string) => {
    setOrderSelectedIndices((prev) => ({ ...prev, [key]: [] }));
    setFeedbacks((prev) => {
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  };

  const handleCheckOrder = (
    entry: KeyedQuizItem,
    words: string[],
    answer: string,
    qText: string,
    explanation: string
  ) => {
    const indices = orderSelectedIndices[entry.key] || [];
    const built = indices
      .map((i) => words[i])
      .join(' ')
      .replace(/\s+([.,!?])/g, '$1')
      .trim();

    const ok = normalizeDutchText(built) === normalizeDutchText(answer);
    setFeedbacks((prev) => ({
      ...prev,
      [entry.key]: {
        ok,
        message: ok
          ? `Harika! ${explanation}`
          : `Kurulan: "${built || '(boş)'}" · Doğru cümle: "${answer}". ${explanation}`
      }
    }));
    onRecordMistake(
      entry.key,
      entry.chapterId,
      qText,
      explanation,
      ok,
      entry.videoId
    );
  };

  const handleVoiceDrill = (key: string, targetNl: string) => {
    const RecCtor = getSpeechRecognitionConstructor();
    if (!RecCtor) return;

    const recognition = new RecCtor();
    recognition.lang = accent;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setListeningKey(key);
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript || '';
      const ok = normalizeDutchText(transcript) === normalizeDutchText(targetNl);
      setSpokenResults((prev) => ({ ...prev, [key]: { transcript, ok } }));
      setListeningKey(null);
    };
    recognition.onerror = () => setListeningKey(null);
    recognition.onend = () => setListeningKey(null);

    try {
      recognition.start();
    } catch {
      setListeningKey(null);
    }
  };

  return (
    <div className="space-y-4">
      {items.map((entry) => {
        const { key, idx, item, videoTitle } = entry;
        const fb = feedbacks[key];

        if (item.type === 'mcq') {
          const selected = mcqSelected[key];
          return (
            <div
              key={key}
              className="p-4 sm:p-5 rounded-xl bg-[#0B1120]/80 border border-slate-800 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-amber-400 tabular-nums">
                  Soru {idx + 1} · Çoktan Seçmeli
                </span>
                {videoTitle && (
                  <span className="text-xs text-slate-500 truncate max-w-[280px]">
                    {videoTitle}
                  </span>
                )}
              </div>
              <p className="font-medium text-white text-sm sm:text-base">{item.q}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {item.options.map((opt, oIdx) => {
                  const isChosen = selected === oIdx;
                  const isRight = oIdx === item.answer;
                  let optionStyle =
                    'bg-slate-900 hover:bg-slate-800 border-slate-700/80 text-slate-200';
                  if (fb && isChosen && isRight) {
                    optionStyle =
                      'bg-emerald-500/15 border-emerald-500/50 text-emerald-200';
                  } else if (fb && isChosen && !isRight) {
                    optionStyle =
                      'bg-rose-500/15 border-rose-500/50 text-rose-200';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        handleMcqCheck(entry, oIdx, item.answer, item.q, item.explanation)
                      }
                      className={`text-left px-3.5 py-2.5 rounded-lg text-sm border transition-colors cursor-pointer ${optionStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {fb && <FeedbackBanner ok={fb.ok} message={fb.message} />}
            </div>
          );
        }

        if (item.type === 'fill') {
          const revealed = Boolean(revealedAnswers[key]);
          return (
            <div
              key={key}
              className="p-4 sm:p-5 rounded-xl bg-[#0B1120]/80 border border-slate-800 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-sky-400 tabular-nums">
                  Soru {idx + 1} · Boşluk Doldurma
                </span>
                <div className="flex items-center gap-2">
                  {videoTitle && (
                    <span className="text-xs text-slate-500 truncate max-w-[220px] hidden sm:inline">
                      {videoTitle}
                    </span>
                  )}
                  {item.speech && (
                    <button
                      type="button"
                      onClick={() => speakDutch(item.speech!, accent, speechSpeed)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Cümleyi Dinle</span>
                    </button>
                  )}
                </div>
              </div>

              <p className="font-medium text-white text-sm sm:text-base">{item.q}</p>
              <div className="text-sm text-amber-200 font-mono bg-slate-900 border border-slate-800 px-3.5 py-2.5 rounded-lg">
                {item.sentence}
              </div>
              <p className="text-xs text-slate-400">İpucu: {item.hint}</p>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={fillInputs[key] || ''}
                  onChange={(e) =>
                    setFillInputs((prev) => ({ ...prev, [key]: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleFillCheck(entry, item.answer, item.q, item.explanation);
                    }
                  }}
                  placeholder="Cevabı yazın..."
                  className="px-3.5 py-2 rounded-lg text-sm bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-amber-400 min-w-[200px]"
                />
                <button
                  type="button"
                  onClick={() =>
                    handleFillCheck(entry, item.answer, item.q, item.explanation)
                  }
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors cursor-pointer"
                >
                  Kontrol Et
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setRevealedAnswers((prev) => ({ ...prev, [key]: !revealed }))
                  }
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                >
                  {revealed ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Gizle</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Cevabı Gör</span>
                    </>
                  )}
                </button>
              </div>

              {revealed && (
                <p className="text-xs text-sky-300 font-mono">
                  Doğru yanıt: {item.answer}
                </p>
              )}

              {fb && <FeedbackBanner ok={fb.ok} message={fb.message} />}
            </div>
          );
        }

        if (item.type === 'order') {
          const chosenIndices = orderSelectedIndices[key] || [];
          return (
            <div
              key={key}
              className="p-4 sm:p-5 rounded-xl bg-[#0B1120]/80 border border-slate-800 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-emerald-400 tabular-nums">
                  Soru {idx + 1} · Cümle Sıralama
                </span>
                {videoTitle && (
                  <span className="text-xs text-slate-500 truncate max-w-[280px]">
                    {videoTitle}
                  </span>
                )}
              </div>
              <p className="font-medium text-white text-sm sm:text-base">{item.q}</p>

              <div className="min-h-[46px] p-3 rounded-lg bg-slate-900 border border-dashed border-slate-700 flex flex-wrap items-center gap-2">
                {chosenIndices.length > 0 ? (
                  chosenIndices.map((wordIdx, pos) => (
                    <button
                      key={`${key}-sel-${wordIdx}-${pos}`}
                      type="button"
                      onClick={() => handleRemoveWordAtPos(key, pos)}
                      className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-500/40 cursor-pointer"
                      title="Kaldırmak için tıklayın"
                    >
                      {item.words[wordIdx]} ×
                    </button>
                  ))
                ) : (
                  <span className="text-xs text-slate-500">
                    Aşağıdaki kelimelere sırayla tıklayarak cümleyi oluşturun...
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {item.words.map((word, wIdx) => {
                  const isUsed = chosenIndices.includes(wIdx);
                  return (
                    <button
                      key={`${key}-pool-${wIdx}`}
                      type="button"
                      disabled={isUsed}
                      onClick={() => handleAddWordIndex(key, wIdx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        isUsed
                          ? 'bg-slate-900/40 border-slate-800/60 text-slate-600 cursor-not-allowed'
                          : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200 cursor-pointer'
                      }`}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleCheckOrder(
                      entry,
                      item.words,
                      item.answer,
                      item.q,
                      item.explanation
                    )
                  }
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors cursor-pointer"
                >
                  Sıralamayı Kontrol Et
                </button>
                <button
                  type="button"
                  onClick={() => handleClearOrder(key)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Temizle</span>
                </button>
                {fb && (
                  <button
                    type="button"
                    onClick={() => speakDutch(item.answer, accent, speechSpeed)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Doğru Cümleyi Dinle</span>
                  </button>
                )}
              </div>

              {fb && <FeedbackBanner ok={fb.ok} message={fb.message} />}
            </div>
          );
        }

        const showTr = drillShowTr[key] ?? true;
        const spoken = spokenResults[key];
        const isListening = listeningKey === key;

        return (
          <div
            key={key}
            className="p-4 sm:p-5 rounded-xl bg-[#0B1120]/80 border border-slate-800 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-sky-300 tabular-nums">
                Soru {idx + 1} · Hızlı Konuşma Tekrarı
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakDutch(item.nl, accent, speechSpeed)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 transition-colors cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sesli Dinle</span>
                </button>
                {speechRecSupported && (
                  <button
                    type="button"
                    onClick={() => handleVoiceDrill(key, item.nl)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isListening
                        ? 'bg-rose-500 text-white'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                    }`}
                  >
                    <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isListening ? 'Dinleniyor...' : 'Mikrofonla Söyle'}</span>
                  </button>
                )}
              </div>
            </div>

            <p className="text-sm text-slate-300">{item.prompt}</p>

            <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <div className="font-display font-semibold text-amber-300 text-base">
                  {item.nl}
                </div>
                {showTr && (
                  <div className="text-xs text-slate-400 mt-1">
                    Türkçesi: {item.tr}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  setDrillShowTr((prev) => ({ ...prev, [key]: !showTr }))
                }
                className="text-xs text-slate-400 hover:text-slate-200 self-start sm:self-center cursor-pointer"
              >
                {showTr ? 'Türkçeyi Gizle' : 'Türkçeyi Göster'}
              </button>
            </div>

            {spoken && (
              <FeedbackBanner
                ok={spoken.ok}
                message={
                  spoken.ok
                    ? `Harika telaffuz! Algılanan: "${spoken.transcript}"`
                    : `Algılanan: "${spoken.transcript}" · Hedef: "${item.nl}"`
                }
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

const FeedbackBanner: React.FC<{ ok: boolean; message: string }> = ({
  ok,
  message
}) => {
  return (
    <div
      className={`flex items-start gap-2 text-xs p-3 rounded-lg border ${
        ok
          ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
          : 'bg-rose-500/10 text-rose-300 border-rose-500/30'
      }`}
    >
      {ok ? (
        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
      ) : (
        <XCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
      )}
      <span>{message}</span>
    </div>
  );
};
