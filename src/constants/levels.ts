// Level-up XP thresholds and titles
export interface Level {
  level: number;
  title: string;
  xpRequired: number;
  emoji: string;
}

export const LEVELS: Level[] = [
  { level: 1, title: 'Rookie', xpRequired: 0, emoji: '🌱' },
  { level: 2, title: 'Starter', xpRequired: 100, emoji: '🌿' },
  { level: 3, title: 'Consistent', xpRequired: 300, emoji: '🌳' },
  { level: 4, title: 'Warrior', xpRequired: 600, emoji: '⚔️' },
  { level: 5, title: 'Champion', xpRequired: 1000, emoji: '🏆' },
  { level: 6, title: 'Legend', xpRequired: 1500, emoji: '👑' },
  { level: 7, title: 'Hero', xpRequired: 2200, emoji: '🦸' },
  { level: 8, title: 'Master', xpRequired: 3000, emoji: '🧙' },
  { level: 9, title: 'Guru', xpRequired: 4000, emoji: '🌟' },
  { level: 10, title: 'Besh Master', xpRequired: 5500, emoji: '💎' },
];

export function getLevelForXP(xp: number): Level {
  let current = LEVELS[0];
  for (const lvl of LEVELS) {
    if (xp >= lvl.xpRequired) current = lvl;
    else break;
  }
  return current;
}

export function getNextLevel(xp: number): Level | null {
  const current = getLevelForXP(xp);
  const idx = LEVELS.findIndex(l => l.level === current.level);
  return idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
}

export function getXPProgress(xp: number): { current: number; needed: number; percent: number } {
  const currentLvl = getLevelForXP(xp);
  const nextLvl = getNextLevel(xp);
  if (!nextLvl) return { current: xp, needed: 0, percent: 100 };
  const inLevel = xp - currentLvl.xpRequired;
  const levelSpan = nextLvl.xpRequired - currentLvl.xpRequired;
  return { current: inLevel, needed: levelSpan, percent: Math.round((inLevel / levelSpan) * 100) };
}
