import { useRef, useState, type ReactNode } from 'react'
import type { ClipLesson, VocabItem } from '../lib/types'
import styles from './VideoLesson.module.css'

interface VideoLessonProps {
  lesson: ClipLesson
  onFinished: () => void
}

function highlightText(text: string, vocab: VocabItem[], activeIds: string[]) {
  if (!activeIds.length) return text
  const targets = vocab.filter((v) => activeIds.includes(v.id))
  if (!targets.length) return text

  const parts: ReactNode[] = []
  let remaining = text
  let key = 0

  while (remaining.length) {
    let earliest = -1
    let match: VocabItem | null = null
    for (const v of targets) {
      const idx = remaining.indexOf(v.characters)
      if (idx !== -1 && (earliest === -1 || idx < earliest)) {
        earliest = idx
        match = v
      }
    }
    if (!match || earliest === -1) {
      parts.push(remaining)
      break
    }
    if (earliest > 0) parts.push(remaining.slice(0, earliest))
    parts.push(
      <span key={key++} className="word-highlight active">
        {match.characters}
      </span>,
    )
    remaining = remaining.slice(earliest + match.characters.length)
  }

  return parts
}

export function VideoLesson({ lesson, onFinished }: VideoLessonProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [ended, setEnded] = useState(false)

  const cue = lesson.subtitles.find((s) => time >= s.start && time < s.end)
  const watchedEnough = ended || (duration > 0 && time / duration >= 0.85) || time >= 20
  const showJyutping = lesson.level === 'beginner'
  const cueJyutping =
    cue && showJyutping
      ? lesson.vocab
          .filter((v) => cue.highlightIds.includes(v.id))
          .map((v) => v.jyutping)
          .join(' · ')
      : ''

  return (
    <section className={styles.wrap}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Watch with captions</p>
        <h1>{lesson.title}</h1>
        <p className={styles.sub}>
          Key words light up in the captions as they appear. Watch the clip, then take the quiz.
        </p>
      </header>

      <div className={styles.playerShell}>
        <div className={styles.player}>
          <video
            ref={videoRef}
            className={styles.video}
            src={lesson.videoSrc}
            poster={lesson.poster}
            controls
            playsInline
            preload="metadata"
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
            onEnded={() => setEnded(true)}
          />
        </div>

        <div className={styles.subs} aria-live="polite">
          {cue ? (
            <>
              <p className={styles.cantonese} lang="zh-HK">
                {highlightText(cue.cantonese, lesson.vocab, cue.highlightIds)}
              </p>
              {cueJyutping ? <p className={styles.jyutpingLine}>{cueJyutping}</p> : null}
              <p className={styles.english}>{cue.english}</p>
            </>
          ) : (
            <p className={styles.placeholder}>Press play — captions and highlights appear here.</p>
          )}
        </div>
      </div>

      <div className={styles.legend}>
        {lesson.vocab.map((v) => {
          const active = cue?.highlightIds.includes(v.id)
          return (
            <span key={v.id} className={`${styles.chip} ${active ? styles.chipActive : ''}`}>
              <strong lang="zh-HK">{v.characters}</strong> · {v.jyutping} · {v.meaning}
            </span>
          )
        })}
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className="btn btn-primary"
          onClick={onFinished}
          disabled={!watchedEnough}
        >
          {watchedEnough ? 'Continue to quiz' : 'Watch the clip…'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onFinished}>
          Skip to quiz
        </button>
      </div>
    </section>
  )
}
