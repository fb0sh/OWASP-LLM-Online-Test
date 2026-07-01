import type { Question } from "../data/types";

interface MultipleChoiceProps {
  question: Question;
  keyPrefix: string;
  selected: string[];
  hasFeedback: boolean;
  isCorrect: boolean;
  isPartial: boolean;
  onToggle: (label: string) => void;
}

export function MultipleChoice({ question, keyPrefix, selected, hasFeedback, isCorrect, isPartial, onToggle }: MultipleChoiceProps) {
  return (
    <div className="options">
      {question.options!.map((opt, i) => {
        const isSel = selected.includes(opt.label);
        let cls = "option";
        if (hasFeedback) {
          const isAns = question.answer.includes(opt.label);
          if (isSel && isAns) cls += " correct";
          else if (isSel && !isAns) cls += " wrong";
          else if (!isSel && isAns) cls += " reveal-correct";
        } else if (isSel) {
          cls += " selected";
        }
        return (
          <div key={i} className={cls} onClick={() => !hasFeedback && onToggle(opt.label)}>
            <input
              type="checkbox"
              value={opt.label}
              id={`${keyPrefix}-${i}`}
              checked={isSel}
              disabled={hasFeedback}
              onChange={() => onToggle(opt.label)}
            />
            <label htmlFor={`${keyPrefix}-${i}`}>{opt.label}. {opt.text}</label>
          </div>
        );
      })}
    </div>
  );
}
