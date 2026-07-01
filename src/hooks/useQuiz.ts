import { useReducer } from "react";
import { SECTIONS, toScaledScore, getLevel } from "../data/questions";
import type { QuizState, QuizAction, Section } from "../data/types";

function qKey(s: number, q: number) {
  return `${s}-${q}`;
}

function createInitialState(): QuizState {
  return {
    sectionIdx: 0,
    questionIdx: 0,
    answers: {},
    feedbacks: {},
    scores: {},
    completed: false,
    started: false,
  };
}

function totalQuestions() {
  return SECTIONS.reduce((s, sec) => s + sec.questions.length, 0);
}

function checkAnswer(q: Section["questions"][0], selected: string | string[]): { status: "correct" | "wrong" | "partial"; earned: number } {
  if (q.type === "rank") {
    const correct = JSON.stringify(selected) === JSON.stringify(q.answer);
    return { status: correct ? "correct" : "wrong", earned: correct ? q.score : 0 };
  }
  if (q.type === "multiple") {
    const sel = selected as string[];
    const sortedSel = [...sel].sort();
    const sortedAns = [...q.answer].sort();
    if (JSON.stringify(sortedSel) === JSON.stringify(sortedAns)) {
      return { status: "correct", earned: q.score };
    }
    const hasSomeCorrect = sel.some((a) => q.answer.includes(a));
    const noWrong = sel.every((a) => q.answer.includes(a));
    if (hasSomeCorrect && noWrong && sel.length < q.answer.length) {
      const earned = Math.round(q.score * (sel.filter((a) => q.answer.includes(a)).length / q.answer.length));
      return { status: "partial", earned };
    }
    return { status: "wrong", earned: 0 };
  }
  // single
  const correct = selected === q.answer[0];
  return { status: correct ? "correct" : "wrong", earned: correct ? q.score : 0 };
}

function reducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case "SET_ANSWER": {
      return { ...state, answers: { ...state.answers, [action.key]: action.value }, started: true };
    }
    case "SUBMIT": {
      const [s, q] = action.key.split("-").map(Number);
      const question = SECTIONS[s].questions[q];
      let selected = state.answers[action.key];

      // For rank questions with no stored answer, use default order
      if (!selected && question.type === "rank") {
        selected = question.items!.map((i) => i.label || i.text);
      }

      if (!selected || (Array.isArray(selected) && selected.length === 0) || state.feedbacks[action.key]) {
        return state;
      }
      const { status, earned } = checkAnswer(question, selected);

      // Last question → complete assessment immediately
      const isLast = s === SECTIONS.length - 1 && q === SECTIONS[s].questions.length - 1;

      return {
        ...state,
        feedbacks: { ...state.feedbacks, [action.key]: status },
        scores: { ...state.scores, [action.key]: earned },
        completed: isLast ? true : state.completed,
      };
    }
    case "NEXT": {
      const section = SECTIONS[state.sectionIdx];
      if (state.questionIdx < section.questions.length - 1) {
        return { ...state, questionIdx: state.questionIdx + 1 };
      }
      // Move to next section or complete
      const nextSection = state.sectionIdx + 1;
      if (nextSection >= SECTIONS.length) {
        return { ...state, completed: true };
      }
      return { ...state, sectionIdx: nextSection, questionIdx: 0 };
    }
    case "JUMP_TO_SECTION": {
      if (action.idx >= 0 && action.idx < SECTIONS.length && !state.completed) {
        return { ...state, sectionIdx: action.idx, questionIdx: 0 };
      }
      return state;
    }
    case "JUMP_TO_QUESTION": {
      if (!state.completed && action.sectionIdx >= 0 && action.sectionIdx < SECTIONS.length) {
        const sec = SECTIONS[action.sectionIdx];
        if (action.questionIdx >= 0 && action.questionIdx < sec.questions.length) {
          return { ...state, sectionIdx: action.sectionIdx, questionIdx: action.questionIdx };
        }
      }
      return state;
    }
    case "RESTART": {
      return createInitialState();
    }
    default:
      return state;
  }
}

export function useQuiz() {
  const [state, dispatch] = useReducer(reducer, undefined, createInitialState);

  const section = SECTIONS[state.sectionIdx];
  const question = section?.questions[state.questionIdx] ?? null;
  const key = qKey(state.sectionIdx, state.questionIdx);
  const totalQs = totalQuestions();
  const answeredCount = Object.keys(state.feedbacks).length;
  const totalRaw = Object.values(state.scores).reduce((a, b) => a + b, 0);
  const scaled = toScaledScore(totalRaw);
  const level = getLevel(scaled);

  const sectionScores = SECTIONS.map((sec, si) => ({
    title: sec.title,
    titleEn: sec.titleEn,
    maxRaw: sec.maxRaw,
    earned: sec.questions.reduce((sum, _, qi) => sum + (state.scores[qKey(si, qi)] || 0), 0),
  }));

  const hasFeedback = !!state.feedbacks[key];

  // Build global question map for the matrix
  const globalQuestions: { globalId: number; sectionIdx: number; questionIdx: number }[] = [];
  let gid = 1;
  SECTIONS.forEach((sec, si) => {
    sec.questions.forEach((_, qi) => {
      globalQuestions.push({ globalId: gid++, sectionIdx: si, questionIdx: qi });
    });
  });

  const currentGlobalId = (() => {
    let id = 1;
    for (let si = 0; si < state.sectionIdx; si++) {
      id += SECTIONS[si].questions.length;
    }
    return id + state.questionIdx;
  })();

  return {
    state,
    dispatch,
    section,
    question,
    key,
    totalQs,
    answeredCount,
    totalRaw,
    scaled,
    level,
    sectionScores,
    hasFeedback,
    globalQuestions,
    currentGlobalId,
    qKey,
    SECTIONS,
  };
}
