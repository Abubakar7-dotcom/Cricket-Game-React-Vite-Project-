import * as fc from 'fast-check';
import { OUTCOMES } from '../constants/probabilities';
import { COMMENTARY, getCommentary } from '../constants/commentary';

// Feature: cricket-game, Property 22: Commentary matches outcome
// Validates: Requirements 10.1, 10.4
test('Property 22: Commentary matches outcome', () => {
  fc.assert(
    fc.property(
      fc.constantFrom(...OUTCOMES),
      (outcome) => {
        for (let i = 0; i < 50; i++) {
          const result = getCommentary(outcome);
          expect(COMMENTARY[outcome]).toContain(result);
        }
      }
    )
  );
});
