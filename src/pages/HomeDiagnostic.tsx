import { useNavigate } from 'react-router-dom'
import { DiagnosticQuiz } from '../components/DiagnosticQuiz'
import { loadProgress } from '../lib/storage'
import type { LearnerLevel } from '../lib/types'
import styles from './HomeDiagnostic.module.css'

export function HomeDiagnostic() {
  const navigate = useNavigate()
  const existing = loadProgress()

  function finish(_level: LearnerLevel, _score: number, _total: number) {
    navigate('/browse')
  }

  return (
    <div className={styles.hero}>
      <div className={styles.atmosphere} aria-hidden="true" />
      <div className={styles.content}>
        <p className={`${styles.brand} anim-brand`}>CantoClip</p>
        <h1 className={`${styles.headline} anim-rise`}>Learn Cantonese from the media you love.</h1>
        <p className={`${styles.support} anim-rise-delay`}>
          A short diagnostic places you — then pick video clips, novels, articles, or newspaper
          briefs.
        </p>

        {existing.level ? (
          <div className={`${styles.resume} anim-rise`}>
            <p>
              Welcome back — you&apos;re marked as <strong>{existing.level}</strong>.
            </p>
            <div className={styles.actions}>
              <button type="button" className="btn btn-primary" onClick={() => navigate('/browse')}>
                Continue browsing
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  /* stay and retake — scroll into quiz */
                  document.getElementById('diagnostic')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Retake diagnostic
              </button>
            </div>
          </div>
        ) : null}

        <div id="diagnostic" className={styles.quizSlot}>
          <DiagnosticQuiz onComplete={finish} />
        </div>
      </div>
    </div>
  )
}
