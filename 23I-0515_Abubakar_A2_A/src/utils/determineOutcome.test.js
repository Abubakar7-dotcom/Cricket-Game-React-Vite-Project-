import { describe, it } from 'vitest';
import * as fc from 'fast-check';
import { OUTCOMES, AGGRESSIVE_PROBS, DEFENSIVE_PROBS } from '../constants/probabilities.js';
import { determineOutcome } from './determineOutcome.js';

// Feature: cricket-game, Property 12: Outcome determined by slider position
// Validates: Requirements 5.4, 5.5

describe('Property 12: Outcome determined by slider position', () => {
  it('returned outcome cumulative range contains sliderPos', () => {
    const tables = { aggressive: AGGRESSIVE_PROBS, defensive: DEFENSIVE_PROBS };

    fc.assert(
      fc.property(
        fc.float({ min: 0, max: 1 }),
        fc.constantFrom('aggressive', 'defensive'),
        (sliderPos, style) => {
          const probs = tables[style];
          const outcome = determineOutcome(sliderPos, probs);

          // Build cumulative ranges for each outcome key
          let cumulative = 0;
          for (const key of OUTCOMES) {
            const lower = cumulative;
            cumulative += probs[key];
            if (key === outcome) {
              // sliderPos must be in [lower, cumulative)
              // Allow for floating-point edge: sliderPos === 1.0 maps to last outcome
              return sliderPos >= lower && (sliderPos < cumulative || key === OUTCOMES[OUTCOMES.length - 1]);
            }
          }
          return false; // outcome not found in OUTCOMES
        }
      )
    );
  });
});
