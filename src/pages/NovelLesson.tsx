import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { NovelReader } from '../components/NovelReader'
import { Quiz } from '../components/Quiz'
import { VocabPrep } from '../components/VocabPrep'
import { getWrittenLesson } from '../data/novels'
import { saveQuizAttempt } from '../lib/storage'
import styles from './Lesson.module.css'

type Step = 'vocab' | 'read' | 'quiz'

export function WrittenLessonPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const lesson = id ? getWrittenLesson(id) : undefined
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
          {step === 'read' && '2 · Read'}
          {step === 'quiz' && '3 · Quiz'}
        </span>
      </header>

      <main className="page">
        {step === 'vocab' && (
          <VocabPrep
            vocab={lesson.vocab}
            continueLabel="Read the text"
            onContinue={() => setStep('read')}
          />
        )}
        {step === 'read' && (
          <NovelReader lesson={lesson} onContinue={() => setStep('quiz')} />
        )}
        {step === 'quiz' && (
          <div className={styles.quizBlock}>
            <Quiz
              title="Comprehension check"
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

/** Back-compat export */
export { WrittenLessonPage as NovelLesson }
