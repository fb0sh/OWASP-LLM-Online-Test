import type { Question } from "../data/types";

interface RankingProps {
  question: Question;
  keyPrefix: string;
  items: string[];
  hasFeedback: boolean;
  isCorrect: boolean;
  onMoveUp: (idx: number) => void;
  onMoveDown: (idx: number) => void;
}

export function Ranking({ question, keyPrefix, items, hasFeedback, isCorrect, onMoveUp, onMoveDown }: RankingProps) {
  return (
    <div className="rank-list">
      {items.map((itemVal, idx) => {
        const item = question.items!.find((i) => (i.label || i.text) === itemVal);
        if (!item) return null;
        const display = item.label ? `${item.label}. ${item.text}` : item.text;
        return (
          <div key={itemVal} className="rank-item" tabIndex={0}>
            <span className="rank-number">{idx + 1}</span>
            <span className="rank-item-text">{display}</span>
            {!hasFeedback && (
              <div className="rank-buttons">
                <button disabled={idx === 0} onClick={() => onMoveUp(idx)}>▲</button>
                <button disabled={idx === items.length - 1} onClick={() => onMoveDown(idx)}>▼</button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
