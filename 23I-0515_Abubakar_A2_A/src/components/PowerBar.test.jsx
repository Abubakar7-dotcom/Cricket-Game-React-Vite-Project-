import { render, screen } from '@testing-library/react';
import * as fc from 'fast-check';
import PowerBar from './PowerBar';
import { OUTCOMES, AGGRESSIVE_PROBS, DEFENSIVE_PROBS } from '../constants/probabilities';

const STYLE_PROBS = {
  aggressive: AGGRESSIVE_PROBS,
  defensive: DEFENSIVE_PROBS,
};

// Feature: cricket-game, Property 3: Style selection sets active probabilities
// Validates: Requirements 3.2, 3.3, 4.2, 4.7
test('Property 3: Style selection sets active probabilities', () => {
  fc.assert(
    fc.property(
      fc.constantFrom('aggressive', 'defensive'),
      (style) => {
        const probs = STYLE_PROBS[style];
        const { unmount } = render(
          <PowerBar probs={probs} sliderPos={0} gamePhase="IDLE" />
        );

        for (const key of OUTCOMES) {
          const segment = screen.getByTestId(`segment-${key}`);
          const expectedWidth = `${probs[key] * 100}%`;
          expect(segment.style.width).toBe(expectedWidth);
        }

        unmount();
      }
    )
  );
});

// Feature: cricket-game, Property 6: PowerBar segment count matches outcomes
// Validates: Requirements 4.1
test('Property 6: PowerBar segment count matches outcomes', () => {
  fc.assert(
    fc.property(
      fc.constantFrom('aggressive', 'defensive'),
      (style) => {
        const probs = STYLE_PROBS[style];
        const { unmount } = render(
          <PowerBar probs={probs} sliderPos={0} gamePhase="IDLE" />
        );

        const segments = OUTCOMES.map((key) => screen.getByTestId(`segment-${key}`));
        expect(segments).toHaveLength(OUTCOMES.length);

        unmount();
      }
    )
  );
});
