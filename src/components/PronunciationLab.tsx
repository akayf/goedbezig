import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { PRONUNCIATION_SOUNDS } from '../data/curriculum';
import { SpeechSpeed } from '../types/curriculum';
import { speakDutch } from '../utils/speech';

interface PronunciationLabProps {
  speechSpeed: SpeechSpeed;
  onJumpToChapter3: () => void;
}

export const PronunciationLab: React.FC<PronunciationLabProps> = ({
  speechSpeed,
  onJumpToChapter3
}) => {
  const [selectedId, setSelectedId] = useState(PRONUNCIATION_SOUNDS[0].id);
  const activeSound =
    PRONUNCIATION_SOUNDS.find((s) => s.id === selectedId) ||
    PRONUNCIATION_SOUNDS[0];

  return (
    <section className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-amber-400">
            Fonetik Rehber · NL &amp; BE (Vlaanderen)
          </p>
          <h2 className="font-display text-2xl font-bold text-white text-balance">
            Türkçe Konuşanlar İçin Hollandaca Telaffuz Laboratuvarı
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl">
            Goed Bezig NL telaffuz serisinden derlenen zorlu harf ve ses gruplarını
            Hollanda (NL) ve Belçika Flaman (BE) aksanlarıyla yan yana dinleyerek karşılaştırın.
          </p>
        </div>

        <button
          type="button"
          onClick={onJumpToChapter3}
          className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start"
        >
          Bölüm 3 Video Dersine Git
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5 h-fit">
          {PRONUNCIATION_SOUNDS.map((sound) => {
            const isSelected = sound.id === activeSound.id;
            return (
              <button
                key={sound.id}
                type="button"
                onClick={() => setSelectedId(sound.id)}
                className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500/15 border-amber-500/50 text-white'
                    : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="font-display text-xl font-bold text-amber-300">
                  {sound.grapheme}
                </div>
                <div className="text-xs font-mono text-slate-400 mt-1">
                  {sound.ipa}
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-800 pb-4">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-amber-300">
                {activeSound.grapheme}
              </span>
              <span className="font-mono text-sm text-sky-300">
                {activeSound.ipa}
              </span>
            </div>
            <span className="text-xs text-slate-400">
              Seçili ses hızı: {speechSpeed}x
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-white mb-1.5">
                Türkçe Açıklama &amp; Ağız Pozisyonu
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed max-w-[70ch]">
                {activeSound.trTip}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-4 rounded-xl bg-[#0B1120] border border-slate-800 space-y-1.5">
                <div className="text-xs font-semibold text-amber-300">
                  Hollanda Aksanı (nl-NL)
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {activeSound.nlNote}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#0B1120] border border-slate-800 space-y-1.5">
                <div className="text-xs font-semibold text-sky-300">
                  Flaman Aksanı (nl-BE)
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {activeSound.beNote}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">
              Karşılaştırmalı Örnek Kelimeler
            </h3>
            <div className="divide-y divide-slate-800 border border-slate-800 rounded-xl bg-[#0B1120]">
              {activeSound.examples.map((ex) => (
                <div
                  key={ex.word}
                  className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display font-semibold text-base text-white">
                        {ex.word}
                      </span>
                      <span className="text-xs text-slate-400">· {ex.meaning}</span>
                    </div>
                    <p className="text-xs text-slate-400 italic">“{ex.sentence}”</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => speakDutch(ex.word, 'nl-NL', speechSpeed)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>NL</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => speakDutch(ex.word, 'nl-BE', speechSpeed)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>BE</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => speakDutch(ex.sentence, 'nl-NL', speechSpeed)}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
                    >
                      Cümleyi Dinle
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
