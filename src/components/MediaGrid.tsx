import { Link } from 'react-router-dom'
import type { ClipLesson, WrittenLesson } from '../lib/types'
import { levelLabel } from '../lib/level'
import styles from './MediaGrid.module.css'

interface MediaGridProps {
  clips: ClipLesson[]
  written: WrittenLesson[]
}

const typeLabel: Record<string, string> = {
  youtube: 'YouTube',
  reel: 'Reel',
  movie: 'Movie clip',
  novel: 'Novel',
  article: 'Article',
  newspaper: 'Newspaper',
}

const writtenPath = (id: string) => `/read/${id}`

export function MediaGrid({ clips, written }: MediaGridProps) {
  return (
    <div className={styles.grid}>
      {clips.map((clip, i) => (
        <Link
          key={clip.id}
          to={`/clip/${clip.id}`}
          className={`${styles.tile} anim-rise`}
          style={{ animationDelay: `${0.05 * i}s` }}
        >
          <div
            className={styles.thumb}
            style={{
              backgroundImage: clip.poster
                ? `linear-gradient(180deg, rgba(27,36,48,0.1), rgba(27,36,48,0.45)), url(${clip.poster})`
                : undefined,
            }}
          >
            <span className={styles.badge}>{typeLabel[clip.type]}</span>
            <span className={styles.duration}>{clip.durationLabel}</span>
          </div>
          <div className={styles.body}>
            <h3>{clip.title}</h3>
            <p>{clip.description}</p>
            <span className={styles.level}>{levelLabel(clip.level)}</span>
          </div>
        </Link>
      ))}

      {written.map((item, i) => (
        <Link
          key={item.id}
          to={writtenPath(item.id)}
          className={`${styles.tile} anim-rise`}
          style={{ animationDelay: `${0.05 * (clips.length + i)}s` }}
        >
          <div
            className={styles.thumb}
            style={{
              background: `linear-gradient(145deg, hsl(${item.coverHue} 35% 42%), hsl(${item.coverHue + 25} 30% 28%))`,
            }}
          >
            <span className={styles.badge}>{typeLabel[item.type]}</span>
            <span className={styles.novelMark} lang="zh-HK">
              {item.mark}
            </span>
          </div>
          <div className={styles.body}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <span className={styles.level}>{levelLabel(item.level)}</span>
          </div>
        </Link>
      ))}
    </div>
  )
}
