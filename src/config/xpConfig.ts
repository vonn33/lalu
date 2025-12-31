/**
 * XP and Leveling Configuration
 *
 * ELI5: This file defines the "rules" for our gamification system.
 * How much XP do you need to level up? How much XP do you get for
 * completing a lesson? All those numbers live here.
 *
 * Having them in one place makes it easy to tweak the balance later.
 */

/**
 * XP required to reach each level.
 * Level 1 starts at 0 XP, Level 2 requires 100 total XP, etc.
 */
export const XP_LEVEL_THRESHOLDS: Record<number, number> = {
  1: 0,
  2: 100,
  3: 300,
  4: 600,
  5: 1000,
  6: 1500,
  7: 2100,
  8: 2800,
  9: 3600,
  10: 4500,
};

/**
 * XP rewards for various actions in the platform.
 */
export const XP_REWARDS = {
  /** XP for completing a lesson (base amount) */
  lessonComplete: 10,

  /** XP for completing a lesson marked as "medium" difficulty */
  lessonCompleteMedium: 20,

  /** XP for completing a lesson marked as "hard" difficulty */
  lessonCompleteHard: 30,

  /** Bonus XP for getting a perfect score on a quiz */
  quizPerfectScore: 25,

  /** XP for maintaining a daily streak */
  dailyStreak: 10,

  /** XP for first login of the day */
  dailyLogin: 5,
} as const;

/**
 * Calculates the level for a given amount of total XP.
 *
 * @param totalXp - The total XP the student has earned
 * @returns The current level (1-10)
 */
export function calculateLevel(totalXp: number): number {
  // Find the highest level where threshold <= totalXp
  const levels = Object.keys(XP_LEVEL_THRESHOLDS)
    .map(Number)
    .sort((a, b) => b - a);

  for (const level of levels) {
    if (totalXp >= XP_LEVEL_THRESHOLDS[level]) {
      return level;
    }
  }

  return 1;
}

/**
 * Calculates progress toward the next level.
 *
 * @param totalXp - The total XP the student has earned
 * @returns Object with current level info and progress percentage
 */
export function calculateLevelProgress(totalXp: number): {
  currentLevel: number;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
  xpToNextLevel: number;
} {
  const currentLevel = calculateLevel(totalXp);
  const currentLevelXp = XP_LEVEL_THRESHOLDS[currentLevel];
  const nextLevel = currentLevel + 1;

  // If at max level, show 100% progress
  if (!XP_LEVEL_THRESHOLDS[nextLevel]) {
    return {
      currentLevel,
      currentLevelXp,
      nextLevelXp: currentLevelXp,
      progressPercent: 100,
      xpToNextLevel: 0,
    };
  }

  const nextLevelXp = XP_LEVEL_THRESHOLDS[nextLevel];
  const xpInCurrentLevel = totalXp - currentLevelXp;
  const xpNeededForLevel = nextLevelXp - currentLevelXp;
  const progressPercent = Math.floor((xpInCurrentLevel / xpNeededForLevel) * 100);
  const xpToNextLevel = nextLevelXp - totalXp;

  return {
    currentLevel,
    currentLevelXp,
    nextLevelXp,
    progressPercent,
    xpToNextLevel,
  };
}
