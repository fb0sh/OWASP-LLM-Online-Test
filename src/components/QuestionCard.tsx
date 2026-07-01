import type { Question } from "../data/types";
import { SingleChoice } from "./SingleChoice";
import { MultipleChoice } from "./MultipleChoice";
import { Ranking } from "./Ranking";

interface QuestionCardProps {
  question: Question;
  index: number;
  keyPrefix: string;
  selected: string | string[] | undefined;
  hasFeedback: boolean;
  feedbackStatus: "correct" | "wrong" | "partial" | undefined;
  earned: number | undefined;
  onSelect: (value: string | string[]) => void;
  onSubmit: () => void;
  onNext: () => void;
}

export function QuestionCard({
  question,
  index,
  keyPrefix,
  selected,
  hasFeedback,
  feedbackStatus,
  earned,
  onSelect,
  onSubmit,
  onNext,
}: QuestionCardProps) {
  const isCorrect = feedbackStatus === "correct";
  const isPartial = feedbackStatus === "partial";

  return (
    <div className="question">
      <div className="question-header">
        <span className="question-number">第 {index + 1} 题</span>
        <span className="question-score">{question.score} 分</span>
      </div>

      {question.blocks?.map((b, i) => (
        <div key={i} className="content-block">
          <div className="content-block-label">{b.label}</div>
          {b.diagram ? (
            <pre className="diagram-block">{b.diagram}</pre>
          ) : (
            <pre>{b.code}</pre>
          )}
        </div>
      ))}

      {question.text && <p className="question-text">{question.text}</p>}

      {question.type === "single" && (
        <SingleChoice
          question={question}
          keyPrefix={keyPrefix}
          selected={selected as string | undefined}
          hasFeedback={hasFeedback}
          isCorrect={isCorrect}
          onSelect={(v) => onSelect(v)}
        />
      )}
      {question.type === "multiple" && (
        <MultipleChoice
          question={question}
          keyPrefix={keyPrefix}
          selected={(selected as string[]) || []}
          hasFeedback={hasFeedback}
          isCorrect={isCorrect}
          isPartial={isPartial}
          onToggle={(v) => {
            const arr = [...((selected as string[]) || [])];
            const idx = arr.indexOf(v);
            if (idx >= 0) arr.splice(idx, 1);
            else arr.push(v);
            onSelect(arr);
          }}
        />
      )}
      {question.type === "rank" && (
        <Ranking
          question={question}
          keyPrefix={keyPrefix}
          items={(selected as string[]) || question.items!.map((i) => i.label || i.text)}
          hasFeedback={hasFeedback}
          isCorrect={isCorrect}
          onMoveUp={(idx) => {
            const arr = [...((selected as string[]) || question.items!.map((i) => i.label || i.text))];
            if (idx > 0) { [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]]; onSelect(arr); }
          }}
          onMoveDown={(idx) => {
            const arr = [...((selected as string[]) || question.items!.map((i) => i.label || i.text))];
            if (idx < arr.length - 1) { [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]]; onSelect(arr); }
          }}
        />
      )}

      <div className="question-actions">
        <button className="btn" disabled={hasFeedback} onClick={onSubmit}>
          提交答案
        </button>
        {hasFeedback && (
          <button className="btn btn-next" onClick={onNext}>
            下一题 →
          </button>
        )}
      </div>

      {hasFeedback && (
        <div className={`feedback visible feedback-${feedbackStatus}`}>
          {feedbackStatus === "correct" && <><i className="feedback-icon">✓</i> 正确！获得 {earned} 分。</>}
          {feedbackStatus === "partial" && <><i className="feedback-icon">△</i> 部分正确。获得 {earned} / {question.score} 分。</>}
          {feedbackStatus === "wrong" && <><i className="feedback-icon">✗</i> 不正确。</>}
          {question.explanation && <div className="feedback-explanation">{question.explanation}</div>}
        </div>
      )}
    </div>
  );
}
