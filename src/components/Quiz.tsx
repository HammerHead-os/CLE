import { useMemo, useState } from 'react'
import type { QuizQuestion } from '../lib/types'
import styles from './Quiz.module.css'

interface QuizProps {
  title: string
  questions: QuizQuestion[]
  onComplete: (score: number, total: number) => void
}

export function Quiz({ title, questions, onComplete }: QuizProps) {
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [finished, setFinished] = useState(false)

  const q = questions[index]
  const progress = useMemo(
    () => `${Math.min(index + 1, questions.length)} / ${questions.length}`,
    [index, questions.length],
  )

  function choose(i: number) {
    if (selected !== null || finished) return
    setSelected(i)
    const correct = i === q.correctIndex
    const nextScore = score + (correct ? 1 : 0)
    setScore(nextScore)

    window.setTimeout(() => {
      if (index + 1 >= questions.length) {
        setFinished(true)
        onComplete(nextScore, questions.length)
      } else {
        setIndex((n) => n + 1)
        setSelected(null)
      }
    }, 850)
  }

  if (finished) {
    return (
      <section className={styles.wrap}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.result}>
          You scored <strong>{score}</strong> / {questions.length}
        </p>
        <p className={styles.hint}>Your progress has been saved for stats.</p>
      </section>
    )
  }

  return (
    <section className={styles.wrap}>
      <div className={styles.meta}>
        <h2 className={styles.title}>{title}</h2>
        <span className={styles.progress}>{progress}</span>
      </div>
      <p className={styles.tip}>Hint: Jyutping is shown to help you sound out the words.</p>
      <p className={styles.prompt}>{q.prompt}</p>
      {q.jyutping && <p className={styles.roma}>{q.jyutping}</p>}
      <div className={styles.options}>
        {q.options.map((opt, i) => {
          let state = ''
          if (selected !== null) {
            if (i === q.correctIndex) state = styles.correct
            else if (i === selected) state = styles.wrong
          }
          return (
            <button
              key={opt}
              type="button"
              className={`${styles.option} ${state}`}
              onClick={() => choose(i)}
              disabled={selected !== null}
            >
              {opt}
            </button>
          )
        })}
      </div>
    </section>
  )
}
