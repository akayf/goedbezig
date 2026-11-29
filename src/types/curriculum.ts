export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B1+';

export type AccentCode = 'nl-NL' | 'nl-BE';

export type SpeechSpeed = 0.72 | 0.95 | 1.12;

export interface VideoSentence {
  nl: string;
  tr: string;
  focus?: string;
}

export interface VideoLesson {
  title: string;
  videoId: string;
  summary?: string;
  sentences?: VideoSentence[];
  exercises?: QuizItem[];
}

export interface VocabItem {
  nl: string;
  tr: string;
  example: string;
}

export interface GrammarItem {
  rule: string;
  desc: string;
  example: string;
}

export interface McqQuizItem {
  type: 'mcq';
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface FillQuizItem {
  type: 'fill';
  q: string;
  sentence: string;
  hint: string;
  answer: string;
  speech?: string;
  explanation: string;
}

export interface OrderQuizItem {
  type: 'order';
  q: string;
  words: string[];
  answer: string;
  explanation: string;
}

export interface DrillQuizItem {
  type: 'drill';
  prompt: string;
  nl: string;
  tr: string;
}

export type QuizItem = McqQuizItem | FillQuizItem | OrderQuizItem | DrillQuizItem;

export interface Chapter {
  id: number;
  level: CefrLevel;
  title: string;
  duration: string;
  videoId: string;
  videos: VideoLesson[];
  vocab: VocabItem[];
  grammar: GrammarItem[];
  quiz: QuizItem[];
}

export interface MistakeRecord {
  key: string;
  chapterId: number;
  videoId?: string;
  q: string;
  explanation: string;
}

export type StudyTrack = 'curriculum' | 'workshop';

export interface AppState {
  accent: AccentCode;
  speechSpeed: SpeechSpeed;
  completedIds: number[];
  masteredWords: string[];
  mistakes: MistakeRecord[];
  activeChapterId: number;
  activeTrack: StudyTrack;
  activeCurriculumId?: number;
  activeWorkshopId?: number;
}

export interface PronunciationSound {
  id: string;
  grapheme: string;
  ipa: string;
  trTip: string;
  nlNote: string;
  beNote: string;
  examples: Array<{
    word: string;
    meaning: string;
    sentence: string;
  }>;
}
