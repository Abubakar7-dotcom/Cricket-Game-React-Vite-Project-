import { describe, it } from 'vitest';
import * as fc from 'fast-check';
import { OUTCOMES, AGGRESSIVE_PROBS, DEFENSIVE_PROBS } from './probabilities.js';

// Feature: cricket-game, Property 7: Probability tables sum to 1.0
// Validates: Requirements 4.3, 4.4

describe('Property 7: Probability tables sum to 1.0', () => {
  it('sum of all outcome probabilities equals 1.0 within floating-point tolerance', () => {
    const tables = { aggressive: AGGRESSIVE_PROBS, defensive: DEFENSIVE_PROBS };

    fc.assert(
      fc.property(
        fc.constantFrom('aggressive', 'defensive'),
        (style) => {
          const probs = tables[style];
          const sum = OUTCOMES.reduce((acc, key) => acc + probs[key], 0);
          return Math.abs(sum - 1) < 1e-9;
        }
      )
    );
  });
});

// Feature: cricket-game, Property 4: Aggressive has higher risk than Defensive
// Validates: Requirements 3.4, 3.5

describe('Property 4: Aggressive has higher risk than Defensive', () => {
  it('AGGRESSIVE_PROBS wicket probability exceeds DEFENSIVE_PROBS wicket probability', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        return AGGRESSIVE_PROBS['wicket'] > DEFENSIVE_PROBS['wicket'];
      })
    );
  });

  it('AGGRESSIVE_PROBS combined 4+6 probability exceeds DEFENSIVE_PROBS combined 4+6 probability', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        return (AGGRESSIVE_PROBS['4'] + AGGRESSIVE_PROBS['6']) > (DEFENSIVE_PROBS['4'] + DEFENSIVE_PROBS['6']);
      })
    );
  });
});

// Feature: cricket-game, Property 8: Defensive probability constraints
// Validates: Requirements 4.6

describe('Property 8: Defensive probability constraints', () => {
  it('DEFENSIVE_PROBS wicket probability is less than 0.40', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        return DEFENSIVE_PROBS['wicket'] < 0.40;
      })
    );
  });

  it('DEFENSIVE_PROBS combined 4+6 probability is less than 0.25', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        return DEFENSIVE_PROBS['4'] + DEFENSIVE_PROBS['6'] < 0.25;
      })
    );
  });
});
