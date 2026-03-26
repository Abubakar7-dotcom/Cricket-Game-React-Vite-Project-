import { describe, it } from 'vitest';
import { expect } from 'vitest';
import * as fc from 'fast-check';
import { gameReducer, INITIAL_STATE } from './useGameMachine.js';
import { OUTCOMES } from '../constants/probabilities.js';

// Feature: cricket-game, Property 5: Style required before first delivery
// Validates: Requirements 3.7
describe('Property 5: Style required before first delivery', () => {
  it('dispatching START_DELIVERY on IDLE state with battingStyle=null leaves gamePhase as IDLE', () => {
    fc.assert(
      fc.property(fc.constant(null), (_battingStyle) => {
        const state = { ...INITIAL_STATE, gamePhase: 'IDLE', battingStyle: null };
        const result = gameReducer(state, { type: 'START_DELIVERY' });
        return result.gamePhase === 'IDLE';
      })
    );
  });
});

// Feature: cricket-game, Property 18: Game ends at 12 deliveries
// Validates: Requirements 8.3
describe('Property 18: Game ends at 12 deliveries', () => {
  it('dispatching RESULT_DONE with ballsRemaining=0 transitions to GAME_OVER', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 1 }),
        (wickets) => {
          // ballsRemaining=1 before the last ball; after BAT_ANIM_DONE it becomes 0
          // We simulate the state after applyOutcome has already decremented ballsRemaining to 0
          const state = {
            ...INITIAL_STATE,
            gamePhase: 'RESULT',
            ballsRemaining: 0,
            wickets,
          };
          const result = gameReducer(state, { type: 'RESULT_DONE' });
          return result.gamePhase === 'GAME_OVER';
        }
      )
    );
  });
});

// Feature: cricket-game, Property 19: Game ends at 2 wickets
// Validates: Requirements 8.2, 8.4
describe('Property 19: Game ends at 2 wickets', () => {
  it('after BAT_ANIM_DONE with wicket outcome gives wickets=2, RESULT_DONE transitions to GAME_OVER', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 11 }),
        (ballsRemaining) => {
          // State with wickets=1, lastOutcome='wicket'; BAT_ANIM_DONE calls applyOutcome → wickets=2
          const stateBeforeBatAnim = {
            ...INITIAL_STATE,
            gamePhase: 'ANIMATING',
            wickets: 1,
            ballsRemaining,
            lastOutcome: 'wicket',
          };
          const afterBatAnim = gameReducer(stateBeforeBatAnim, { type: 'BAT_ANIM_DONE' });
          // Now dispatch RESULT_DONE
          const result = gameReducer(afterBatAnim, { type: 'RESULT_DONE' });
          return result.gamePhase === 'GAME_OVER';
        }
      )
    );
  });
});

// Feature: cricket-game, Property 21: Restart produces initial state
// Validates: Requirements 9.2, 9.3, 9.4, 9.5, 9.6
describe('Property 21: Restart produces initial state', () => {
  it('dispatching RESTART from any arbitrary state deep-equals INITIAL_STATE', () => {
    fc.assert(
      fc.property(
        fc.record({
          gamePhase: fc.constantFrom('IDLE', 'BOWLING', 'WAITING_FOR_CLICK', 'ANIMATING', 'RESULT', 'GAME_OVER'),
          battingStyle: fc.option(fc.constantFrom('aggressive', 'defensive'), { nil: null }),
          runs: fc.nat({ max: 120 }),
          wickets: fc.integer({ min: 0, max: 2 }),
          ballsRemaining: fc.integer({ min: 0, max: 12 }),
          sliderPos: fc.float({ min: 0, max: 1 }),
          sliderDir: fc.constantFrom(1, -1),
          batAnimating: fc.boolean(),
          commentaryText: fc.string(),
          lastOutcome: fc.option(fc.constantFrom(...OUTCOMES), { nil: null }),
        }),
        (arbitraryState) => {
          const result = gameReducer(arbitraryState, { type: 'RESTART' });
          expect(result).toEqual(INITIAL_STATE);
          return true;
        }
      )
    );
  });
});

// ─── Tasks 6.2–6.8 ───────────────────────────────────────────────────────────

import { render, screen } from '@testing-library/react';
import Scoreboard from '../components/Scoreboard.jsx';

// Feature: cricket-game, Property 11: Click freezes slider
// Validates: Requirements 5.3
describe('Property 11: Click freezes slider', () => {
  it('PLAYER_CLICK on WAITING_FOR_CLICK freezes sliderPos to the value in the action', () => {
    fc.assert(
      fc.property(
        fc.float({ min: 0, max: 1, noNaN: true }),
        (sliderPos) => {
          const state = {
            ...INITIAL_STATE,
            gamePhase: 'WAITING_FOR_CLICK',
            battingStyle: 'aggressive',
          };
          const result = gameReducer(state, { type: 'PLAYER_CLICK', sliderPos });
          return result.sliderPos === sliderPos;
        }
      )
    );
  });
});

// Feature: cricket-game, Property 13: Bowling phase blocks slider interaction
// Validates: Requirements 5.6, 6.2
describe('Property 13: Bowling phase blocks slider interaction', () => {
  it('PLAYER_CLICK on BOWLING state leaves gamePhase as BOWLING and sliderPos unchanged', () => {
    fc.assert(
      fc.property(
        fc.float({ min: 0, max: 1, noNaN: true }),
        fc.float({ min: 0, max: 1, noNaN: true }),
        (existingSliderPos, clickedSliderPos) => {
          const state = {
            ...INITIAL_STATE,
            gamePhase: 'BOWLING',
            battingStyle: 'aggressive',
            sliderPos: existingSliderPos,
          };
          const result = gameReducer(state, { type: 'PLAYER_CLICK', sliderPos: clickedSliderPos });
          return result.gamePhase === 'BOWLING' && result.sliderPos === existingSliderPos;
        }
      )
    );
  });
});

// Feature: cricket-game, Property 14: Slider resets after outcome
// Validates: Requirements 5.7
describe('Property 14: Slider resets after outcome', () => {
  it('RESULT_DONE on a RESULT state with non-zero sliderPos resets sliderPos to 0', () => {
    fc.assert(
      fc.property(
        fc.float({ min: Math.fround(0.001), max: 1, noNaN: true }),
        fc.integer({ min: 1, max: 11 }),
        fc.integer({ min: 0, max: 1 }),
        (sliderPos, ballsRemaining, wickets) => {
          const state = {
            ...INITIAL_STATE,
            gamePhase: 'RESULT',
            sliderPos,
            ballsRemaining,
            wickets,
            battingStyle: 'aggressive',
          };
          const result = gameReducer(state, { type: 'RESULT_DONE' });
          return result.sliderPos === 0;
        }
      )
    );
  });
});

// Feature: cricket-game, Property 15: Batting animation triggered on click
// Validates: Requirements 7.1, 7.2
describe('Property 15: Batting animation triggered on click', () => {
  it('PLAYER_CLICK on WAITING_FOR_CLICK sets batAnimating to true', () => {
    fc.assert(
      fc.property(
        fc.float({ min: 0, max: 1, noNaN: true }),
        fc.constantFrom('aggressive', 'defensive'),
        (sliderPos, battingStyle) => {
          const state = {
            ...INITIAL_STATE,
            gamePhase: 'WAITING_FOR_CLICK',
            battingStyle,
          };
          const result = gameReducer(state, { type: 'PLAYER_CLICK', sliderPos });
          return result.batAnimating === true;
        }
      )
    );
  });
});

// Feature: cricket-game, Property 16: Scoreboard updated after batting animation
// Validates: Requirements 7.3
describe('Property 16: Scoreboard updated after batting animation', () => {
  it('BAT_ANIM_DONE on ANIMATING state reflects updated scores in rendered Scoreboard', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(...OUTCOMES),
        fc.nat({ max: 100 }),
        fc.integer({ min: 0, max: 1 }),
        fc.integer({ min: 1, max: 12 }),
        (lastOutcome, runs, wickets, ballsRemaining) => {
          const state = {
            ...INITIAL_STATE,
            gamePhase: 'ANIMATING',
            battingStyle: 'aggressive',
            runs,
            wickets,
            ballsRemaining,
            lastOutcome,
          };
          const result = gameReducer(state, { type: 'BAT_ANIM_DONE' });
          const { unmount } = render(
            <Scoreboard
              runs={result.runs}
              wickets={result.wickets}
              ballsRemaining={result.ballsRemaining}
            />
          );
          const runsEl = screen.getByTestId('runs');
          const wicketsEl = screen.getByTestId('wickets');
          const ballsEl = screen.getByTestId('balls-remaining');
          const ok =
            runsEl.textContent === String(result.runs) &&
            wicketsEl.textContent === String(result.wickets) &&
            ballsEl.textContent.includes(String(result.ballsRemaining));
          unmount();
          return ok;
        }
      )
    );
  });
});

// Feature: cricket-game, Property 2: Scoreboard updates after outcome
// Validates: Requirements 2.4
describe('Property 2: Scoreboard updates after outcome', () => {
  it('applying any outcome via BAT_ANIM_DONE reflects new runs/wickets in rendered Scoreboard', () => {
    fc.assert(
      fc.property(
        fc.record({
          runs: fc.nat({ max: 100 }),
          wickets: fc.integer({ min: 0, max: 1 }),
          ballsRemaining: fc.integer({ min: 1, max: 12 }),
        }),
        fc.constantFrom(...OUTCOMES),
        ({ runs, wickets, ballsRemaining }, lastOutcome) => {
          const state = {
            ...INITIAL_STATE,
            gamePhase: 'ANIMATING',
            battingStyle: 'aggressive',
            runs,
            wickets,
            ballsRemaining,
            lastOutcome,
          };
          const result = gameReducer(state, { type: 'BAT_ANIM_DONE' });
          const { unmount } = render(
            <Scoreboard
              runs={result.runs}
              wickets={result.wickets}
              ballsRemaining={result.ballsRemaining}
            />
          );
          const runsEl = screen.getByTestId('runs');
          const wicketsEl = screen.getByTestId('wickets');
          const ok =
            runsEl.textContent === String(result.runs) &&
            wicketsEl.textContent === String(result.wickets);
          unmount();
          return ok;
        }
      )
    );
  });
});

// Feature: cricket-game, Property 23: Commentary cleared on new delivery
// Validates: Requirements 10.5
describe('Property 23: Commentary cleared on new delivery', () => {
  it('START_DELIVERY on a RESULT state with non-empty commentaryText clears commentaryText', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1 }),
        fc.constantFrom('aggressive', 'defensive'),
        (commentaryText, battingStyle) => {
          const state = {
            ...INITIAL_STATE,
            gamePhase: 'RESULT',
            battingStyle,
            commentaryText,
            ballsRemaining: 6,
          };
          const result = gameReducer(state, { type: 'START_DELIVERY' });
          return result.commentaryText === '';
        }
      )
    );
  });
});
