import { Link } from 'react-router-dom'
import { averageScore, loadProgress } from '../lib/storage'
import { levelLabel } from '../lib/level'
import styles from './StatsBar.module.css'

export function StatsBar() {
  const progress = loadProgress()
  const avg = averageScore(progress.attempts)

  return (
    <div className={styles.bar}>
      {progress.level && <span className="level-pill">{levelLabel(progress.level)}</span>}
      <span>{progress.attempts.length} lessons</span>
      {avg !== null && <span>avg {avg}%</span>}
      <Link to="/results" className={styles.link}>
        Stats
      </Link>
    </div>
  )
}
