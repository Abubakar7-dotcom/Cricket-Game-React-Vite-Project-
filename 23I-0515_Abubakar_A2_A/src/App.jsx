import { useEffect } from 'react';
import { useGameMachine } from './hooks/useGameMachine.js';
import { useSlider } from './hooks/useSlider.js';
import { AGGRESSIVE_PROBS, DEFENSIVE_PROBS } from './constants/probabilities.js';
import GameField from './components/GameField.jsx';
import Scoreboard from './components/Scoreboard.jsx';
import PowerBar from './components/PowerBar.jsx';
import BattingStyleSelector from './components/BattingStyleSelector.jsx';
import Commentary from './components/Commentary.jsx';
import GameOver from './components/GameOver.jsx';
import './App.css';

export default function App() {
  const [state, dispatch] = useGameMachine();
  const {
    gamePhase,
    battingStyle,
    runs,
    wickets,
    ballsRemaining,
    sliderPos: frozenSliderPos,
    batAnimating,
    commentaryText,
  } = state;

  const active = gamePhase === 'WAITING_FOR_CLICK';
  const { pos: sliderPos, posRef } = useSlider(active, 0.4);

  // Dispatch RESULT_DONE 800ms after entering RESULT phase
  useEffect(() => {
    if (gamePhase === 'RESULT') {
      const timer = setTimeout(() => {
        dispatch({ type: 'RESULT_DONE' });
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [gamePhase, dispatch]);

  // Auto-start delivery when style is selected in IDLE, or when returning to BOWLING
  useEffect(() => {
    if (gamePhase === 'IDLE' && battingStyle !== null) {
      dispatch({ type: 'START_DELIVERY' });
    }
  }, [gamePhase, battingStyle, dispatch]);

  function handleStyleSelect(style) {
    dispatch({ type: 'SELECT_STYLE', style });
  }

  function handleClick() {
    if (gamePhase === 'WAITING_FOR_CLICK') {
      dispatch({ type: 'PLAYER_CLICK', sliderPos: posRef.current });
    }
  }

  function handleRestart() {
    dispatch({ type: 'RESTART' });
  }

  const probs = battingStyle === 'aggressive' ? AGGRESSIVE_PROBS : DEFENSIVE_PROBS;
  const displaySliderPos = active ? sliderPos : frozenSliderPos;

  const phaseLabel = {
    IDLE: battingStyle ? 'Ready' : '👆 Select a batting style to begin',
    BOWLING: '🏏 Ball incoming...',
    WAITING_FOR_CLICK: '🖱️ Click to play your shot!',
    ANIMATING: '💥 Playing shot...',
    RESULT: commentaryText,
    GAME_OVER: 'Game Over',
  }[gamePhase] ?? '';

  return (
    <div id="app" onClick={handleClick}>
      <div className="app-header">
        <h1 className="app-title">🏏 Cricket Game</h1>
        <p className="app-subtitle">2 overs · 2 wickets</p>
      </div>
      <Scoreboard
        runs={runs}
        wickets={wickets}
        ballsRemaining={ballsRemaining}
      />
      <BattingStyleSelector
        selected={battingStyle}
        onSelect={handleStyleSelect}
        disabled={gamePhase !== 'IDLE'}
      />
      <GameField
        gamePhase={gamePhase}
        batAnimating={batAnimating}
        onBowlingDone={() => dispatch({ type: 'BOWLING_DONE' })}
        onBatAnimDone={() => dispatch({ type: 'BAT_ANIM_DONE' })}
      />
      <div className="power-bar-section">
        <div className="power-bar-header">
          <span className="power-bar-title">Power Bar</span>
          <span className="power-bar-hint">
            {gamePhase === 'WAITING_FOR_CLICK' ? '⬇ Slider moving — click to stop!' : 'Stop the slider in a high-scoring zone'}
          </span>
        </div>
        <PowerBar
          probs={probs}
          sliderPos={displaySliderPos}
          gamePhase={gamePhase}
        />
      </div>
      {phaseLabel && gamePhase !== 'RESULT' && (
        <div className="phase-status">{phaseLabel}</div>
      )}
      <Commentary text={commentaryText} />
      {gamePhase === 'GAME_OVER' && (
        <GameOver
          runs={runs}
          wickets={wickets}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
