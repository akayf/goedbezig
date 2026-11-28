import { AccentCode, SpeechSpeed } from '../types/curriculum';

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function speakDutch(
  text: string,
  accent: AccentCode = 'nl-NL',
  rate: SpeechSpeed = 0.95,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (!isSpeechSupported() || !text.trim()) {
    onEnd?.();
    return;
  }

  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = accent;
  utter.rate = rate;

  const voices = window.speechSynthesis.getVoices();
  const exactMatch = voices.find((v) =>
    v.lang.toLowerCase().startsWith(accent.toLowerCase())
  );
  const dutchFallback = voices.find((v) =>
    v.lang.toLowerCase().startsWith('nl')
  );

  if (exactMatch) {
    utter.voice = exactMatch;
  } else if (dutchFallback) {
    utter.voice = dutchFallback;
  }

  utter.onstart = () => onStart?.();
  utter.onend = () => onEnd?.();
  utter.onerror = () => onEnd?.();

  window.speechSynthesis.speak(utter);
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function normalizeDutchText(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:"'()]/g, '')
    .replace(/\s+/g, ' ');
}
