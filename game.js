
// Skyline Sprint core logic (deterministic, testable, no DOM).
export const LANES = 5;
export function createGame(seed = 42) {
  return { seed, tick: 0, lane: 2, score: 0, combo: 0, lives: 3, speed: 1, over: false, items: [] };
}
function rand(state) { state.seed = (state.seed * 1103515245 + 12345) % 2147483648; return state.seed / 2147483648; }
export function move(state, dir) {
  if (state.over) return state;
  state.lane = Math.max(0, Math.min(LANES - 1, state.lane + dir));
  return state;
}
export function step(state) {
  if (state.over) return state;
  state.tick += 1;
  if (state.tick % 6 === 0) {
    const lane = Math.floor(rand(state) * LANES);
    const kind = rand(state) < 0.72 ? 'orb' : 'block';
    state.items.push({ lane, row: 0, kind });
  }
  for (const it of state.items) it.row += state.speed;
  const arrived = state.items.filter(i => i.row >= 10);
  state.items = state.items.filter(i => i.row < 10);
  for (const it of arrived) {
    if (it.lane === state.lane && it.kind === 'orb') { state.combo += 1; state.score += 10 + state.combo * 2; }
    else if (it.lane === state.lane && it.kind === 'block') { state.lives -= 1; state.combo = 0; if (state.lives <= 0) state.over = true; }
    else if (it.kind === 'orb') { state.combo = 0; }
  }
  if (state.tick % 120 === 0) state.speed = Math.min(2.2, state.speed + 0.15);
  if (state.tick >= 3600) state.over = true; // 60 seconds at 60 ticks/s booth round
  return state;
}
export function summary(state) {
  return { score: state.score, lives: state.lives, combo: state.combo, tick: state.tick, over: state.over };
}
