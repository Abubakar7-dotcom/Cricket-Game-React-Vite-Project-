import { describe, it } from 'vitest';
import * as fc from 'fast-check';
import { OUTCOMES } from '../constants/probabilities.js';
import { applyOutcome } from './applyOutcome.js';

// Feature: cricket-game, Property 17: applyOutcome updates scores correctly
// Validates: Requirements 8.6, 8.7

describe('Property 17: applyOutcome updates scores correctly', () => {
  it('wicket increments wickets by 1, leaves runs unchanged, decrements ballsRemaining by 1', () => {
    fc.assert(
      fc.property(
        fc.record({
          runs: fc.nat(),
          wickets: fc.integer({ min: 0, max: 1 }),
          ballsRemaining: fc.integer({ min: 1, max: 12 }),
        }),
        (state) => {
          const result = applyOutcome(state, 'wicket');
          return (
            result.wickets === state.wickets + 1 &&
            result.runs === state.runs &&
            result.ballsRemaining === state.ballsRemaining - 1
          );
        }
      )
    );
  });

  it('runs outcome adds run value to runs, leaves wickets unchanged, decrements ballsRemaining by 1', () => {
    const runOutcomes = OUTCOMES.filter((o) => o !== 'wicket');

    fc.assert(
      fc.property(
        fc.record({
          runs: fc.nat(),
          wickets: fc.integer({ min: 0, max: 1 }),
          ballsRemaining: fc.integer({ min: 1, max: 12 }),
        }),
        fc.constantFrom(...runOutcomes),
        (state, outcome) => {
          const result = applyOutcome(state, outcome);
          return (
            result.runs === state.runs + Number(outcome) &&
            result.wickets === state.wickets &&
            result.ballsRemaining === state.ballsRemaining - 1
          );
        }
      )
    );
  });
});
