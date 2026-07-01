interface SectionScore {
  title: string;
  titleEn: string;
  maxRaw: number;
  earned: number;
}

interface ResultsProps {
  scaled: number;
  level: { title: string; en: string; desc: string };
  sectionScores: SectionScore[];
  onRestart: () => void;
}

export function Results({ scaled, level, sectionScores, onRestart }: ResultsProps) {
  return (
    <div className="results visible">
      <h2>评估完成</h2>
      <div className="results-level">
        最终等级：<strong>{level.title}（{level.en}）</strong>
      </div>
      <div className="results-score-wrap">
        <div className="results-score-number">{scaled}</div>
        <div className="results-score-label">分（满分 100）</div>
      </div>
      <div className="results-description">{level.desc}</div>

      <div className="results-section-breakdown">
        <h3>章节得分明细</h3>
        {sectionScores.map((s, i) => (
          <div key={i} className="results-section-row">
            <span className="rsr-label">{s.title}（{s.titleEn}）</span>
            <span className="rsr-score">{s.earned} / {s.maxRaw}</span>
          </div>
        ))}
      </div>

      <div className="results-actions">
        <button className="btn" onClick={onRestart}>重新测评</button>
      </div>
    </div>
  );
}
