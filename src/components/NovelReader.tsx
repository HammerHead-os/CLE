import { useMemo, useState } from 'react'
import type { WrittenLesson, WrittenMediaType, VocabItem } from '../lib/types'
import { speakCantonese } from '../lib/speak'
import styles from './NovelReader.module.css'

interface NovelReaderProps {
  lesson: WrittenLesson
  onContinue: () => void
}

const typeEyebrow: Record<WrittenMediaType, string> = {
  novel: 'Novel excerpt',
  article: 'Article',
  newspaper: 'Newspaper',
}

function buildSegments(paragraph: string, vocab: VocabItem[], highlightIds: string[]) {
  const targets = vocab.filter((v) => highlightIds.includes(v.id))
  const segments: { text: string; vocab?: VocabItem }[] = []
  let remaining = paragraph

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
      segments.push({ text: remaining })
      break
    }
    if (earliest > 0) segments.push({ text: remaining.slice(0, earliest) })
    segments.push({ text: match.characters, vocab: match })
    remaining = remaining.slice(earliest + match.characters.length)
  }

  return segments
}

export function NovelReader({ lesson, onContinue }: NovelReaderProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const segments = useMemo(
    () => buildSegments(lesson.paragraph, lesson.vocab, lesson.highlightIds),
    [lesson],
  )
  const active = lesson.vocab.find((v) => v.id === activeId)

  function selectWord(v: VocabItem) {
    setActiveId(v.id)
    speakCantonese(v.characters)
  }

  return (
    <section className={styles.wrap}>
      <header className={`${styles.header} anim-rise`}>
        <p className={styles.eyebrow}>{typeEyebrow[lesson.type]}</p>
        <h1>{lesson.title}</h1>
        <p className={styles.by}>{lesson.source}</p>
        <p className={styles.sub}>
          Tap a highlighted word to hear it. Use Hear paragraph for the full excerpt.
        </p>
      </header>

      <div className={styles.listenBar}>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => speakCantonese(lesson.paragraph)}
        >
          Hear paragraph
        </button>
      </div>

      <article
        className={`${styles.paper} ${lesson.type === 'newspaper' ? styles.newspaper : ''} anim-rise-delay`}
        lang="zh-HK"
      >
        <p className={styles.paragraph}>
          {segments.map((seg, i) =>
            seg.vocab ? (
              <button
                key={`${seg.text}-${i}`}
                type="button"
                className={`${styles.word} ${activeId === seg.vocab.id ? styles.wordActive : ''}`}
                onClick={() => selectWord(seg.vocab!)}
                aria-label={`Hear ${seg.text}`}
              >
                {seg.text}
              </button>
            ) : (
              <span key={`${seg.text}-${i}`}>{seg.text}</span>
            ),
          )}
        </p>
      </article>

      <aside className={styles.glossary}>
        {active ? (
          <div className={styles.glossCard}>
            <div className={styles.chars}>{active.characters}</div>
            <div className={styles.jyutping}>{active.jyutping}</div>
            <div className={styles.meaning}>{active.meaning}</div>
            <button
              type="button"
              className={styles.hear}
              onClick={() => speakCantonese(active.characters)}
            >
              Hear again
            </button>
          </div>
        ) : (
          <p className={styles.hint}>Tap a highlighted word to hear it and see the meaning.</p>
        )}
      </aside>

      <div className={styles.vocabRow}>
        {lesson.vocab.map((v) => (
          <button
            key={v.id}
            type="button"
            className={`${styles.chip} ${activeId === v.id ? styles.chipOn : ''}`}
            onClick={() => selectWord(v)}
          >
            {v.characters}
          </button>
        ))}
      </div>

      <div className={styles.actions}>
        <button type="button" className="btn btn-primary" onClick={onContinue}>
          Take the quiz
        </button>
      </div>
    </section>
  )
}
