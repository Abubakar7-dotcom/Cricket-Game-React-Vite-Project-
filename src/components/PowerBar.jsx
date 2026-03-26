import { OUTCOMES } from '../constants/probabilities.js';
import { OUTCOME_COLORS } from '../constants/colors.js';
import Slider from './Slider.jsx';
import '../styles/PowerBar.css';

const OUTCOME_LABELS = {
  '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '6': '6', 'wicket': 'W',
};

export default function PowerBar({ probs, sliderPos, gamePhase }) {
  return (
    <div className="power-bar-wrapper">
      <div className="power-bar" style={{ position: 'relative', display: 'flex', width: '100%' }}>
        {OUTCOMES.map((key) => (
          <div
            key={key}
            data-testid={`segment-${key}`}
            className="power-bar__segment"
            style={{
              width: `${(probs[key] ?? 0) * 100}%`,
              backgroundColor: OUTCOME_COLORS[key],
            }}
          >
            {(probs[key] ?? 0) >= 0.07 && (
              <span className="power-bar__segment-label">{OUTCOME_LABELS[key]}</span>
            )}
          </div>
        ))}
        <Slider pos={sliderPos ?? 0} />
      </div>
      <div className="power-bar__legend">
        {OUTCOMES.map((key) => (
          <div key={key} className="power-bar__legend-item">
            <span className="power-bar__legend-dot" style={{ backgroundColor: OUTCOME_COLORS[key] }} />
            <span className="power-bar__legend-text">
              {key === 'wicket' ? 'Wicket' : `${key} run${key === '1' ? '' : 's'}`}
            </span>
            <span className="power-bar__legend-pct">{Math.round((probs[key] ?? 0) * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
