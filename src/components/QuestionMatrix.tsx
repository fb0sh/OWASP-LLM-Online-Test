interface MatrixEntry {
  globalId: number;
  sectionIdx: number;
  questionIdx: number;
}

interface QuestionMatrixProps {
  globalQuestions: MatrixEntry[];
  currentGlobalId: number;
  feedbacks: Record<string, "correct" | "wrong" | "partial">;
  onJump: (sectionIdx: number, questionIdx: number) => void;
  qKey: (s: number, q: number) => string;
}

export function QuestionMatrix({ globalQuestions, currentGlobalId, feedbacks, onJump, qKey }: QuestionMatrixProps) {
  return (
    <div className="question-matrix">
      <div className="matrix-label">题目矩阵</div>
      <div className="matrix-grid">
        {globalQuestions.map((gq) => {
          const key = qKey(gq.sectionIdx, gq.questionIdx);
          const fb = feedbacks[key];
          let cls = "matrix-cell";
          if (gq.globalId === currentGlobalId) cls += " current";
          if (fb === "correct") cls += " done-correct";
          else if (fb === "wrong") cls += " done-wrong";
          else if (fb === "partial") cls += " done-partial";
          else if (gq.globalId < currentGlobalId) cls += " done-skipped";

          return (
            <button
              key={key}
              className={cls}
              onClick={() => onJump(gq.sectionIdx, gq.questionIdx)}
              title={`第 ${gq.globalId} 题`}
            >
              {gq.globalId}
            </button>
          );
        })}
      </div>
    </div>
  );
}
