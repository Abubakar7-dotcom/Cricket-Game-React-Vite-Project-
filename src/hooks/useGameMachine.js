import { useReducer } from 'react';
import { determineOutcome } from '../utils/determineOutcome.js';
import { applyOutcome } from '../utils/applyOutcome.js';
import { getCommentary } from '../constants/commentary.js';
import { AGGRESSIVE_PROBS, DEFENSIVE_PROBS } from '../constants/probabilities.js';

export const INITIAL_STATE = {
  gamePhase: 'IDLE',
  battingStyle: null,
  runs: 0,
  wickets: 0,
  ballsRemaining: 12,
  sliderPos: 0,
  sliderDir: 1,
  batAnimating: false,
  commentaryText: '',
  lastOutcome: null,
};

export function gameReducer(state, action) {
  switch (action.type) {
    case 'SELECT_STYLE': {
      if (state.gamePhase !== 'IDLE') return state;
      return { ...state, battingStyle: action.style };
    }

    case 'START_DELIVERY': {
      if (state.battingStyle === null) return state;
      return {
        ...state,
        gamePhase: 'BOWLING',
        sliderPos: 0,
        commentaryText: '',
      };
    }

    case 'BOWLING_DONE': {
      return { ...state, gamePhase: 'WAITING_FOR_CLICK' };
    }

    case 'PLAYER_CLICK': {
      if (state.gamePhase !== 'WAITING_FOR_CLICK') return state;
      const probs = state.battingStyle === 'aggressive' ? AGGRESSIVE_PROBS : DEFENSIVE_PROBS;
      const outcome = determineOutcome(action.sliderPos, probs);
      return {
        ...state,
        gamePhase: 'ANIMATING',
        sliderPos: action.sliderPos,
        batAnimating: true,
        lastOutcome: outcome,
      };
    }

    case 'BAT_ANIM_DONE': {
      const updated = applyOutcome(state, state.lastOutcome);
      return {
        ...updated,
        gamePhase: 'RESULT',
        batAnimating: false,
        commentaryText: getCommentary(state.lastOutcome),
      };
    }

    case 'RESULT_DONE': {
      if (state.ballsRemaining === 0 || state.wickets === 2) {
        return { ...state, gamePhase: 'GAME_OVER' };
      }
      return { ...state, gamePhase: 'BOWLING', sliderPos: 0 };
    }

    case 'RESTART': {
      return INITIAL_STATE;
    }

    default:
      return state;
  }
}

export function useGameMachine() {
  return useReducer(gameReducer, INITIAL_STATE);
}
