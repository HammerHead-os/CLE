import type { VocabItem } from '../lib/types'
import { speakCantonese } from '../lib/speak'
import styles from './VocabPrep.module.css'

interface VocabPrepProps {
  vocab: VocabItem[]
  onContinue: () => void
  continueLabel?: string
}

export function VocabPrep({ vocab, onContinue, continueLabel = 'Continue' }: VocabPrepProps) {
  return (
    <section className={styles.wrap}>
      <header className={`${styles.header} anim-rise`}>
        <p className={styles.eyebrow}>Before you start</p>
        <h1>Key words</h1>
        <p className={styles.sub}>
          Learn these words first — tap Hear it for Jyutping pronunciation.
        </p>
      </header>

      <div className={styles.grid}>
        {vocab.map((v, i) => (
          <article
            key={v.id}
            className={`${styles.card} anim-rise`}
            style={{ animationDelay: `${0.08 * i}s` }}
          >
            <div className={styles.chars} lang="zh-HK">
              {v.characters}
            </div>
            <div className={styles.jyutping}>{v.jyutping}</div>
            <div className={styles.meaning}>{v.meaning}</div>
            <button
              type="button"
              className={styles.speak}
              onClick={() => speakCantonese(v.characters)}
              aria-label={`Pronounce ${v.characters}`}
            >
              Hear it
            </button>
          </article>
        ))}
      </div>

      <div className={styles.actions}>
        <button type="button" className="btn btn-primary" onClick={onContinue}>
          {continueLabel}
        </button>
      </div>
    </section>
  )
}
