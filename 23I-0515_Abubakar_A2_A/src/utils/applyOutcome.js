/**
 * Applies a delivery outcome to the current game state.
 * Returns a new state object (immutable update).
 *
 * @param {object} state - current game state with runs, wickets, ballsRemaining
 * @param {string} outcome - outcome key: '0','1','2','3','4','6', or 'wicket'
 * @returns {object} new state with updated scores and decremented ballsRemaining
 */
export function applyOutcome(state, outcome) {
  const isWicket = outcome === 'wicket';
  return {
    ...state,
    runs: isWicket ? state.runs : state.runs + Number(outcome),
    wickets: isWicket ? state.wickets + 1 : state.wickets,
    ballsRemaining: state.ballsRemaining - 1,
  };
}
