import { useEffect, useRef } from 'react';
import '../styles/GameField.css';

export default function GameField({ gamePhase, batAnimating, onBowlingDone, onBatAnimDone }) {
  const bowlingTimerRef = useRef(null);
  const battingTimerRef = useRef(null);

  // setTimeout fallback for bowling animation (900ms)
  useEffect(() => {
    if (gamePhase === 'BOWLING') {
      bowlingTimerRef.current = setTimeout(() => {
        onBowlingDone?.();
      }, 900);
    }
    return () => clearTimeout(bowlingTimerRef.current);
  }, [gamePhase, onBowlingDone]);

  // setTimeout fallback for batting animation (400ms)
  useEffect(() => {
    if (batAnimating) {
      battingTimerRef.current = setTimeout(() => {
        onBatAnimDone?.();
      }, 400);
    }
    return () => clearTimeout(battingTimerRef.current);
  }, [batAnimating, onBatAnimDone]);

  function handleBallAnimEnd() {
    if (gamePhase === 'BOWLING') {
      clearTimeout(bowlingTimerRef.current);
      onBowlingDone?.();
    }
  }

  function handleBatsmanAnimEnd() {
    if (batAnimating) {
      clearTimeout(battingTimerRef.current);
      onBatAnimDone?.();
    }
  }

  return (
    <div className="game-field">
      <div className="pitch-strip" />
      <div className="bowler-end-marker" />
      <div className="batsman-stumps"><span /><span /><span /></div>
      <div
        className={`batsman${batAnimating ? ' batsman--hitting' : ''}`}
        data-testid="batsman"
        onAnimationEnd={handleBatsmanAnimEnd}
      />
      <div
        className={`ball${gamePhase === 'BOWLING' ? ' ball--bowling' : ''}`}
        data-testid="ball"
        onAnimationEnd={handleBallAnimEnd}
      />
      {gamePhase === 'WAITING_FOR_CLICK' && (
        <div className="game-field__hint">tap to play shot</div>
      )}
    </div>
  );
}
