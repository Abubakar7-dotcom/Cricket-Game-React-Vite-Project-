import { render, screen } from '@testing-library/react';
import * as fc from 'fast-check';
import Scoreboard from './Scoreboard';

// Feature: cricket-game, Property 1: Scoreboard reflects game state
// Validates: Requirements 2.1, 2.2, 2.3
test('Property 1: Scoreboard reflects game state', () => {
  fc.assert(
    fc.property(
      fc.record({
        runs: fc.nat(),
        wickets: fc.integer({ min: 0, max: 2 }),
        ballsRemaining: fc.integer({ min: 0, max: 12 }),
      }),
      ({ runs, wickets, ballsRemaining }) => {
        const { unmount } = render(
          <Scoreboard runs={runs} wickets={wickets} ballsRemaining={ballsRemaining} />
        );

        expect(screen.getByTestId('runs')).toHaveTextContent(String(runs));
        expect(screen.getByTestId('wickets')).toHaveTextContent(String(wickets));
        expect(screen.getByTestId('balls-remaining')).toHaveTextContent(String(ballsRemaining));

        unmount();
      }
    )
  );
});
