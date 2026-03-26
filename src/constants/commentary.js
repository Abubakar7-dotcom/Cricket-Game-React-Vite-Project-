export const COMMENTARY = {
  '0':      ['Dot ball! Excellent bowling.', 'Played and missed.', 'Defended solidly, no run.'],
  '1':      ['Nudged for a single.', 'Quick single taken!', 'Pushed into the gap, one run.'],
  '2':      ['Good running! Two runs.', 'Driven for a couple.', 'Two more on the board.'],
  '3':      ['Three runs! Great placement.', 'They run three!', 'Excellent placement, three runs.'],
  '4':      ['FOUR! Cracking shot!', 'Boundary! Races to the fence!', "That's four! Beautifully timed.", 'Smashed to the boundary!'],
  '6':      ['SIX! Massive hit!', "That's gone into the crowd! Six!", 'Maximum! What a shot!', "Huge six over the bowler's head!"],
  'wicket': ['OUT! What a delivery!', 'WICKET! The stumps are shattered!', 'Gone! Caught behind!', "That's the end of the innings!"],
};

export function getCommentary(outcome) {
  const messages = COMMENTARY[outcome];
  return messages[Math.floor(Math.random() * messages.length)];
}
