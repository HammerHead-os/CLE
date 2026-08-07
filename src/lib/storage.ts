import type { LearnerLevel, QuizAttempt, UserProgress } from './types'

const KEY = 'cantoclip-progress'

const defaultProgress = (): UserProgress => ({
  level: null,
  diagnosticScore: null,
  diagnosticTotal: null,
  attempts: [],
})

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return defaultProgress()
    return { ...defaultProgress(), ...JSON.parse(raw) } as UserProgress
  } catch {
    return defaultProgress()
  }
}

export function saveProgress(progress: UserProgress): void {
  localStorage.setItem(KEY, JSON.stringify(progress))
}

export function saveDiagnostic(level: LearnerLevel, score: number, total: number): UserProgress {
  const next = { ...loadProgress(), level, diagnosticScore: score, diagnosticTotal: total }
  saveProgress(next)
  return next
}

export function saveQuizAttempt(attempt: QuizAttempt): UserProgress {
  const current = loadProgress()
  const next = {
    ...current,
    attempts: [attempt, ...current.attempts].slice(0, 50),
  }
  saveProgress(next)
  return next
}

export function clearProgress(): void {
  localStorage.removeItem(KEY)
}

export function averageScore(attempts: QuizAttempt[]): number | null {
  if (!attempts.length) return null
  const sum = attempts.reduce((acc, a) => acc + a.score / a.total, 0)
  return Math.round((sum / attempts.length) * 100)
}
