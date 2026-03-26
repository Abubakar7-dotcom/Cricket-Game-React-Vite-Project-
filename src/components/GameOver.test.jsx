import { render, screen } from '@testing-library/react';
import * as fc from 'fast-check';
import GameOver from './GameOver';

// Feature: cricket-game, Property 20: GameOver displays final score
// Validates: Requirements 8.5
test('Property 20: GameOver displays final score', () => {
  fc.assert(
    fc.property(
      fc.record({
        runs: fc.nat(),
        wickets: fc.integer({ min: 0, max: 2 }),
      }),
      ({ runs, wickets }) => {
        const { unmount } = render(
          <GameOver runs={runs} wickets={wickets} onRestart={() => {}} />
        );

        expect(screen.getByTestId('final-runs')).toHaveTextContent(String(runs));
        expect(screen.getByTestId('final-wickets')).toHaveTextContent(String(wickets));

        unmount();
      }
    )
  );
});
