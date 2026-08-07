import { Link, useNavigate } from 'react-router-dom'
import { averageScore, clearProgress, loadProgress } from '../lib/storage'
import { levelLabel } from '../lib/level'
import styles from './Results.module.css'

export function Results() {
  const navigate = useNavigate()
  const progress = loadProgress()
  const avg = averageScore(progress.attempts)

  return (
    <div className="page-light">
      <header className="topbar">
        <Link to="/browse" className="brand-mini">
          ← CantoClip
        </Link>
        <Link to="/" className={styles.retake}>
          Retake diagnostic
        </Link>
      </header>

      <main className={`page ${styles.main}`}>
        <header className="anim-rise">
          <p className={styles.eyebrow}>Your progress</p>
          <h1>Learning stats</h1>
        </header>

        <div className={`${styles.cards} anim-rise-delay`}>
          <div className={styles.card}>
            <span className={styles.label}>Level</span>
            <strong>{progress.level ? levelLabel(progress.level) : '—'}</strong>
          </div>
          <div className={styles.card}>
            <span className={styles.label}>Diagnostic</span>
            <strong>
              {progress.diagnosticScore != null && progress.diagnosticTotal != null
                ? `${progress.diagnosticScore}/${progress.diagnosticTotal}`
                : '—'}
            </strong>
          </div>
          <div className={styles.card}>
            <span className={styles.label}>Lessons done</span>
            <strong>{progress.attempts.length}</strong>
          </div>
          <div className={styles.card}>
            <span className={styles.label}>Average quiz</span>
            <strong>{avg !== null ? `${avg}%` : '—'}</strong>
          </div>
        </div>

        <section className={styles.history}>
          <h2>Recent quizzes</h2>
          {!progress.attempts.length ? (
            <p className={styles.empty}>Finish a clip or novel quiz to see history here.</p>
          ) : (
            <ul className={styles.list}>
              {progress.attempts.map((a) => (
                <li key={`${a.lessonId}-${a.at}`}>
                  <div>
                    <strong>{a.lessonTitle}</strong>
                    <span className={styles.meta}>
                      {a.mediaType} · {new Date(a.at).toLocaleString()}
                    </span>
                  </div>
                  <span className={styles.score}>
                    {a.score}/{a.total}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className={styles.actions}>
          <Link to="/browse" className="btn btn-primary">
            Back to media
          </Link>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              clearProgress()
              navigate('/')
            }}
          >
            Reset all progress
          </button>
        </div>
      </main>
    </div>
  )
}
