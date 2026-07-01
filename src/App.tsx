import { useQuiz } from "./hooks/useQuiz";
import { Header } from "./components/Header";
import { ProgressBar } from "./components/ProgressBar";
import { QuestionCard } from "./components/QuestionCard";
import { QuestionMatrix } from "./components/QuestionMatrix";
import { Toc } from "./components/Toc";
import { Results } from "./components/Results";

export default function App() {
  const q = useQuiz();

  if (q.state.completed) {
    return (
      <div className="container">
        <Header />
        <ProgressBar answered={q.totalQs} total={q.totalQs} />
        <Results
          scaled={q.scaled}
          level={q.level}
          sectionScores={q.sectionScores}
          onRestart={() => q.dispatch({ type: "RESTART" })}
        />
        <footer className="site-footer">AI 安全能力评估 · 基于 OWASP LLM Top 10</footer>
      </div>
    );
  }

  if (!q.question) return null;

  const key = q.key;
  const selected = q.state.answers[key];
  const fbStatus = q.state.feedbacks[key];
  const earned = q.state.scores[key];

  return (
    <div className="container">
      <Header />
      <ProgressBar answered={q.answeredCount} total={q.totalQs} />

      {/* Section header */}
      <div className="section-header">
        <div className="section-number">
          章节 {String(q.section.id).padStart(2, "0")}
        </div>
        <h2>{q.section.title}</h2>
        <div className="section-en">{q.section.titleEn}</div>
        <div className="section-intro">{q.section.intro}</div>
      </div>

      <QuestionCard
        question={q.question}
        index={q.state.questionIdx}
        keyPrefix={key}
        selected={selected}
        hasFeedback={q.hasFeedback}
        feedbackStatus={fbStatus}
        earned={earned}
        onSelect={(value) => q.dispatch({ type: "SET_ANSWER", key, value })}
        onSubmit={() => q.dispatch({ type: "SUBMIT", key })}
        onNext={() => q.dispatch({ type: "NEXT" })}
      />

      {/* Question matrix: click to jump */}
      <QuestionMatrix
        globalQuestions={q.globalQuestions}
        currentGlobalId={q.currentGlobalId}
        feedbacks={q.state.feedbacks}
        onJump={(si, qi) => q.dispatch({ type: "JUMP_TO_QUESTION", sectionIdx: si, questionIdx: qi })}
        qKey={q.qKey}
      />

      {/* TOC at bottom */}
      <Toc
        sectionScores={q.sectionScores}
        currentSectionIdx={q.state.sectionIdx}
        completed={q.state.completed}
        onJumpToSection={(idx) => q.dispatch({ type: "JUMP_TO_SECTION", idx })}
      />

      <footer className="site-footer">AI 安全能力评估 · 基于 OWASP LLM Top 10</footer>
    </div>
  );
}
