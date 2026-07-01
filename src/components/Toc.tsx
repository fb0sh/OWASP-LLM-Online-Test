import { SECTIONS } from "../data/questions";
import type { Section } from "../data/types";

interface SectionScore {
  title: string;
  titleEn: string;
  maxRaw: number;
  earned: number;
}

interface TocProps {
  sectionScores: SectionScore[];
  currentSectionIdx: number;
  completed: boolean;
  onJumpToSection: (idx: number) => void;
}

export function Toc({ sectionScores, currentSectionIdx, completed, onJumpToSection }: TocProps) {
  const allDone = SECTIONS.every((_, si) =>
    _.questions.every((_, qi) => {
      const key = `${si}-${qi}`;
      // check if feedback exists globally
      return completed || false;
    })
  );

  return (
    <nav className="toc">
      <h2>目录 · 章节得分</h2>
      <ul className="toc-list">
        {SECTIONS.map((sec, idx) => {
          const score = sectionScores[idx];
          const isActive = idx === currentSectionIdx && !completed;
          return (
            <li key={idx}>
              <button
                className={`toc-link ${isActive ? "toc-active" : ""}`}
                onClick={() => onJumpToSection(idx)}
                disabled={completed}
              >
                <span className="toc-num">0{idx + 1}</span>
                <span className="toc-name">
                  {sec.title}
                  <span className="toc-en">{sec.titleEn}</span>
                </span>
                <span className="toc-score">
                  {score.earned} / {score.maxRaw}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
