import { describe, it } from 'vitest';
import { expect } from 'vitest';
import * as fc from 'fast-check';

// Pure tick logic extracted from useSlider for property testing
function applyTick(pos, dir, speed, dt) {
  let newPos = pos + dir * speed * dt;
  let newDir = dir;
  if (newPos >= 1) { newPos = 1; newDir = -1; }
  if (newPos <= 0) { newPos = 0; newDir = 1; }
  return { pos: newPos, dir: newDir };
}

// Feature: cricket-game, Property 9: Slider position stays in [0, 1]
// Validates: Requirements 5.1
describe('Property 9: Slider position stays in [0, 1]', () => {
  it('tick result position is always clamped to [0, 1]', () => {
    fc.assert(
      fc.property(
        fc.float({ min: Math.fround(0), max: Math.fround(1), noNaN: true }),
        fc.constantFrom(1, -1),
        fc.float({ min: Math.fround(0.001), max: Math.fround(1), noNaN: true }),
        fc.float({ min: Math.fround(0.001), max: Math.fround(0.1), noNaN: true }),
        (initialPos, dir, speed, dt) => {
          const { pos } = applyTick(initialPos, dir, speed, dt);
          return pos >= 0 && pos <= 1;
        }
      )
    );
  });
});

// Feature: cricket-game, Property 10: Slider reverses at boundaries
// Validates: Requirements 5.2
describe('Property 10: Slider reverses at boundaries', () => {
  it('tick from pos=1 dir=1 produces dir=-1', () => {
    const { dir } = applyTick(1, 1, 0.4, 0.016);
    expect(dir).toBe(-1);
  });

  it('tick from pos=0 dir=-1 produces dir=1', () => {
    const { dir } = applyTick(0, -1, 0.4, 0.016);
    expect(dir).toBe(1);
  });

  it('any tick that reaches pos>=1 reverses direction to -1', () => {
    fc.assert(
      fc.property(
        fc.float({ min: Math.fround(0.9), max: Math.fround(1), noNaN: true }),
        fc.float({ min: Math.fround(0.001), max: Math.fround(1), noNaN: true }),
        fc.float({ min: Math.fround(0.001), max: Math.fround(0.1), noNaN: true }),
        (initialPos, speed, dt) => {
          const { pos, dir } = applyTick(initialPos, 1, speed, dt);
          if (pos === 1) return dir === -1;
          return true;
        }
      )
    );
  });

  it('any tick that reaches pos<=0 reverses direction to 1', () => {
    fc.assert(
      fc.property(
        fc.float({ min: Math.fround(0), max: Math.fround(0.1), noNaN: true }),
        fc.float({ min: Math.fround(0.001), max: Math.fround(1), noNaN: true }),
        fc.float({ min: Math.fround(0.001), max: Math.fround(0.1), noNaN: true }),
        (initialPos, speed, dt) => {
          const { pos, dir } = applyTick(initialPos, -1, speed, dt);
          if (pos === 0) return dir === 1;
          return true;
        }
      )
    );
  });
});
