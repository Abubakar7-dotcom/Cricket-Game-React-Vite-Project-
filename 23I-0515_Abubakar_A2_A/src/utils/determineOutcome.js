import { OUTCOMES } from '../constants/probabilities.js';

/**
 * Determines outcome from slider position and probability table.
 * Iterates outcomes in fixed order, accumulating cumulative probability.
 * Returns the outcome key whose cumulative range contains sliderPos.
 *
 * @param {number} sliderPos - 0.0 to 1.0
 * @param {object} probs - probability map (values sum to 1.0)
 * @returns {string} outcome key
 */
export function determineOutcome(sliderPos, probs) {
  let cumulative = 0;
  for (const key of OUTCOMES) {
    cumulative += probs[key];
    if (sliderPos < cumulative) return key;
  }
  return OUTCOMES[OUTCOMES.length - 1]; // fallback for floating point edge
}
