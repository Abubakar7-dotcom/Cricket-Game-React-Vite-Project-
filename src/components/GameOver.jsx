import '../styles/GameOver.css';

export default function GameOver({ runs, wickets, onRestart }) {
  return (
    <div className="game-over-overlay" data-testid="game-over">
      <div className="game-over-content">
        <h2>🏏 Innings Over!</h2>
        <p className="subtitle">Final Scorecard</p>
        <div className="game-over-stats">
          <div className="game-over-stat">
            <span className="game-over-stat__value game-over-stat__value--runs" data-testid="final-runs">{runs}</span>
            <span className="game-over-stat__label">Runs</span>
          </div>
          <div className="game-over-stat" style={{ color: '#475569', fontSize: '2rem', alignSelf: 'center' }}>/</div>
          <div className="game-over-stat">
            <span className="game-over-stat__value game-over-stat__value--wickets" data-testid="final-wickets">{wickets}</span>
            <span className="game-over-stat__label">Wickets</span>
          </div>
        </div>
        <button onClick={onRestart}>Play Again</button>
      </div>
    </div>
  );
}
