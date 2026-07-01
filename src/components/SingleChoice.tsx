import type { Question } from "../data/types";

interface SingleChoiceProps {
  question: Question;
  keyPrefix: string;
  selected: string | undefined;
  hasFeedback: boolean;
  isCorrect: boolean;
  onSelect: (label: string) => void;
}

export function SingleChoice({ question, keyPrefix, selected, hasFeedback, isCorrect, onSelect }: SingleChoiceProps) {
  return (
    <div className="options">
      {question.options!.map((opt, i) => {
        let cls = "option";
        if (hasFeedback) {
          if (opt.label === selected) cls += isCorrect ? " correct" : " wrong";
          else if (question.answer.includes(opt.label)) cls += " reveal-correct";
        } else if (opt.label === selected) {
          cls += " selected";
        }
        return (
          <div key={i} className={cls} onClick={() => !hasFeedback && onSelect(opt.label)}>
            <input
              type="radio"
              name={keyPrefix}
              value={opt.label}
              id={`${keyPrefix}-${i}`}
              checked={opt.label === selected}
              disabled={hasFeedback}
              onChange={() => onSelect(opt.label)}
            />
            <label htmlFor={`${keyPrefix}-${i}`}>{opt.label}. {opt.text}</label>
          </div>
        );
      })}
    </div>
  );
}
