import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { Quiz } from '../components/Quiz'
import { VideoLesson } from '../components/VideoLesson'
import { VocabPrep } from '../components/VocabPrep'
import { getClip } from '../data/clips'
import { saveQuizAttempt } from '../lib/storage'
import styles from './Lesson.module.css'

type Step = 'vocab' | 'watch' | 'quiz'

export function ClipLesson() {
  const { id } = useParams()
  const navigate = useNavigate()
  const lesson = id ? getClip(id) : undefined
  const [step, setStep] = useState<Step>('vocab')
  const [saved, setSaved] = useState(false)

  if (!lesson) {
    return <Navigate to="/browse" replace />
  }

  function handleQuizComplete(score: number, total: number) {
    if (saved) return
    saveQuizAttempt({
      lessonId: lesson!.id,
      lessonTitle: lesson!.title,
      mediaType: lesson!.type,
      score,
      total,
      at: new Date().toISOString(),
    })
    setSaved(true)
  }

  return (
    <div className="page-light">
      <header className="topbar">
        <Link to="/browse" className="brand-mini">
          ← CantoClip
        </Link>
        <span className={styles.stepLabel}>
          {step === 'vocab' && '1 · Words'}
          {step === 'watch' && '2 · Watch'}
          {step === 'quiz' && '3 · Quiz'}
        </span>
      </header>

      <main className="page">
        {step === 'vocab' && (
          <VocabPrep
            vocab={lesson.vocab}
            continueLabel="Watch the clip"
            onContinue={() => setStep('watch')}
          />
        )}
        {step === 'watch' && (
          <VideoLesson lesson={lesson} onFinished={() => setStep('quiz')} />
        )}
        {step === 'quiz' && (
          <div className={styles.quizBlock}>
            <Quiz
              title="Did you catch it?"
              questions={lesson.quiz}
              onComplete={handleQuizComplete}
            />
            {saved && (
              <div className={styles.after}>
                <button type="button" className="btn btn-primary" onClick={() => navigate('/results')}>
                  View stats
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => navigate('/browse')}>
                  More media
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
