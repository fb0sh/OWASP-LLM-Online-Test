export interface ContentBlock {
  label: string;
  code?: string;
  diagram?: string;
}

export interface Option {
  label: string;
  text: string;
}

export interface Question {
  id: number;
  type: "single" | "multiple" | "rank";
  score: number;
  blocks?: ContentBlock[];
  text?: string;
  items?: Option[];
  options?: Option[];
  answer: string[];
  explanation: string;
}

export interface Section {
  id: number;
  title: string;
  titleEn: string;
  intro: string;
  maxRaw: number;
  questions: Question[];
}

export interface QuizState {
  sectionIdx: number;
  questionIdx: number;
  answers: Record<string, string | string[]>;
  feedbacks: Record<string, "correct" | "wrong" | "partial">;
  scores: Record<string, number>;
  completed: boolean;
  started: boolean;
}

export type QuizAction =
  | { type: "SET_ANSWER"; key: string; value: string | string[] }
  | { type: "SUBMIT"; key: string }
  | { type: "NEXT" }
  | { type: "JUMP_TO_SECTION"; idx: number }
  | { type: "JUMP_TO_QUESTION"; sectionIdx: number; questionIdx: number }
  | { type: "RESTART" };
