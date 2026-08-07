import { useState } from 'react'
import { diagnosticQuestions } from '../data/diagnostic'
import { scoreToLevel, levelLabel } from '../lib/level'
import { saveDiagnostic } from '../lib/storage'
import type { LearnerLevel } from '../lib/types'
import styles from './DiagnosticQuiz.module.css'

interface DiagnosticQuizProps {
  onComplete: (level: LearnerLevel, score: number, total: number) => void
}

export function DiagnosticQuiz({ onComplete }: DiagnosticQuizProps) {
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [done, setDone] = useState(false)
  const [level, setLevel] = useState<LearnerLevel | null>(null)

  const q = diagnosticQuestions[index]
  const total = diagnosticQuestions.length

  function choose(i: number) {
    if (selected !== null) return
    setSelected(i)
    const nextScore = score + (i === q.correctIndex ? 1 : 0)
    setScore(nextScore)

    window.setTimeout(() => {
      if (index + 1 >= total) {
        const result = scoreToLevel(nextScore, total)
        saveDiagnostic(result, nextScore, total)
        setLevel(result)
        setDone(true)
      } else {
        setIndex((n) => n + 1)
        setSelected(null)
      }
    }, 550)
  }

  if (done && level) {
    return (
      <section className={`${styles.result} anim-rise`}>
        <p className={styles.eyebrow}>Your level</p>
        <h2 className={styles.level}>{levelLabel(level)}</h2>
        <p className={styles.score}>
          {score} / {total} correct
        </p>
        <p className={styles.copy}>
          We&apos;ll suggest media and novels that fit where you are — click something you want to
          learn.
        </p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onComplete(level, score, total)}
        >
          Browse media
        </button>
      </section>
    )
  }

  return (
    <section className={`${styles.quiz} anim-rise`}>
      <div className={styles.top}>
        <p className={styles.eyebrow}>Quick diagnostic</p>
        <span>
          {index + 1} / {total}
        </span>
      </div>
      <h2 className={styles.prompt}>{q.prompt}</h2>
      <div className={styles.options}>
        {q.options.map((opt, i) => {
          let cls = styles.option
          if (selected !== null) {
            if (i === q.correctIndex) cls += ` ${styles.correct}`
            else if (i === selected) cls += ` ${styles.wrong}`
          }
          return (
            <button
              key={opt}
              type="button"
              className={cls}
              disabled={selected !== null}
              onClick={() => choose(i)}
            >
              {opt}
            </button>
          )
        })}
      </div>
    </section>
  )
}
