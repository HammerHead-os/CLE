export type LearnerLevel = 'beginner' | 'intermediate' | 'advanced'

export type MediaType = 'youtube' | 'reel' | 'movie' | 'novel' | 'article' | 'newspaper'

export type WrittenMediaType = 'novel' | 'article' | 'newspaper'

export interface VocabItem {
  id: string
  characters: string
  jyutping: string
  meaning: string
}

export interface QuizQuestion {
  id: string
  prompt: string
  /** Jyutping under the prompt (especially helpful for beginners) */
  jyutping?: string
  options: string[]
  correctIndex: number
}

export interface SubtitleCue {
  start: number
  end: number
  cantonese: string
  english: string
  highlightIds: string[]
}

export interface ClipLesson {
  id: string
  title: string
  description: string
  type: 'youtube' | 'reel' | 'movie'
  level: LearnerLevel
  /** Path under /public, e.g. /clips/foo.mp4 */
  videoSrc: string
  poster?: string
  durationLabel: string
  vocab: VocabItem[]
  subtitles: SubtitleCue[]
  quiz: QuizQuestion[]
}

export interface WrittenLesson {
  id: string
  title: string
  description: string
  source: string
  level: LearnerLevel
  type: WrittenMediaType
  coverHue: number
  mark: string
  vocab: VocabItem[]
  paragraph: string
  highlightIds: string[]
  quiz: QuizQuestion[]
}

/** @deprecated use WrittenLesson */
export type NovelLesson = WrittenLesson

export interface QuizAttempt {
  lessonId: string
  lessonTitle: string
  mediaType: MediaType
  score: number
  total: number
  at: string
}

export interface UserProgress {
  level: LearnerLevel | null
  diagnosticScore: number | null
  diagnosticTotal: number | null
  attempts: QuizAttempt[]
}
