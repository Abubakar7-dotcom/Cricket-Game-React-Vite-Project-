import '../styles/Scoreboard.css';

export default function Scoreboard({ runs, wickets, ballsRemaining }) {
  const oversCompleted = Math.floor((12 - ballsRemaining) / 6);
  const ballsInOver = (12 - ballsRemaining) % 6;

  return (
    <div className="scoreboard">
      <div className="scoreboard__score">
        <span className="scoreboard__runs" data-testid="runs">{runs}</span>
        <span className="scoreboard__sep">/</span>
        <span className="scoreboard__wickets" data-testid="wickets">{wickets}</span>
        <span className="scoreboard__label">runs / wkts</span>
      </div>
      <div className="scoreboard__divider" />
      <div className="scoreboard__meta">
        <div className="scoreboard__stat">
          <span className="scoreboard__stat-value" data-testid="balls-remaining">{ballsRemaining}</span>
          <span className="scoreboard__stat-label">balls left</span>
        </div>
        <div className="scoreboard__stat">
          <span className="scoreboard__stat-value" data-testid="overs">{oversCompleted}.{ballsInOver}</span>
          <span className="scoreboard__stat-label">overs</span>
        </div>
        <div className="scoreboard__stat">
          <span className="scoreboard__stat-value">{2 - wickets}</span>
          <span className="scoreboard__stat-label">wkts left</span>
        </div>
      </div>
    </div>
  );
}
