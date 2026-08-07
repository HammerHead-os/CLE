import type { LearnerLevel } from './types'

export function scoreToLevel(correct: number, total: number): LearnerLevel {
  if (total <= 0) return 'beginner'
  const ratio = correct / total
  if (ratio < 0.4) return 'beginner'
  if (ratio < 0.75) return 'intermediate'
  return 'advanced'
}

export function levelLabel(level: LearnerLevel): string {
  switch (level) {
    case 'beginner':
      return 'Beginner'
    case 'intermediate':
      return 'Intermediate'
    case 'advanced':
      return 'Advanced'
  }
}

export function levelRank(level: LearnerLevel): number {
  switch (level) {
    case 'beginner':
      return 0
    case 'intermediate':
      return 1
    case 'advanced':
      return 2
  }
}

/** Show lessons at or near the user's level (same or one step easier/harder). */
export function isLevelSuitable(user: LearnerLevel, lesson: LearnerLevel): boolean {
  return Math.abs(levelRank(user) - levelRank(lesson)) <= 1
}
