import { Link, Navigate } from 'react-router-dom'
import { MediaGrid } from '../components/MediaGrid'
import { StatsBar } from '../components/StatsBar'
import { clips } from '../data/clips'
import { writtenLessons } from '../data/novels'
import { isLevelSuitable, levelLabel } from '../lib/level'
import { loadProgress } from '../lib/storage'
import styles from './Browse.module.css'

export function Browse() {
  const progress = loadProgress()
  if (!progress.level) {
    return <Navigate to="/" replace />
  }

  const level = progress.level
  const suitedClips = clips.filter((c) => isLevelSuitable(level, c.level))
  const suitedWritten = writtenLessons.filter((n) => isLevelSuitable(level, n.level))
  const showClips = suitedClips.length ? suitedClips : clips
  const showWritten = suitedWritten.length ? suitedWritten : writtenLessons

  return (
    <div className="page-light">
      <header className="topbar">
        <Link to="/" className="brand-mini">
          CantoClip
        </Link>
        <StatsBar />
      </header>

      <main className={`page ${styles.main}`}>
        <section className={`${styles.intro} anim-rise`}>
          <p className={styles.eyebrow}>Your library</p>
          <h1>Click media you want to learn</h1>
          <p className={styles.sub}>
            Video clips, novels, articles, and newspaper briefs — curated for{' '}
            <strong>{levelLabel(level)}</strong> learners. Tap one to start.
          </p>
        </section>

        <MediaGrid clips={showClips} written={showWritten} />
      </main>
    </div>
  )
}
