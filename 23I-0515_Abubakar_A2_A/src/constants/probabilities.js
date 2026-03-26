export const OUTCOMES = ['0', '1', '2', '3', '4', '6', 'wicket'];

export const AGGRESSIVE_PROBS = {
  '0':      0.10,
  '1':      0.10,
  '2':      0.10,
  '3':      0.05,
  '4':      0.10,
  '6':      0.15,
  'wicket': 0.40,
};
// Sum: 1.00 ✓

export const DEFENSIVE_PROBS = {
  '0':      0.25,
  '1':      0.30,
  '2':      0.20,
  '3':      0.10,
  '4':      0.08,
  '6':      0.02,
  'wicket': 0.05,
};
// Sum: 1.00 ✓
// Wicket (0.05) < 0.40 ✓
// 4+6 (0.10) < 0.25 ✓
