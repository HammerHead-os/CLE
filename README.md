# CantoClip

Learn Cantonese through media — local video clips and novel excerpts.

## GitHub Pages

Live site: **https://hammerhead-os.github.io/CLE/**

Pushes to `main` deploy automatically via GitHub Actions.

## Flow

1. Quick diagnostic → Beginner / Intermediate / Advanced
2. Browse clips and novels suited to your level
3. Clips: vocab prep → watch with highlighted captions → quiz
4. Novels: highlighted paragraph + glossary → quiz
5. Stats saved in `localStorage`

## Local video clips

Put MP4s in `clips/`, then copy them into `public/clips/` so Vite can serve them.

Current lessons:

- `public/clips/insult-cantonese.mp4` — How to insult someone in Cantonese
- `public/clips/beijing-love-scene.mp4` — From Beijing with Love funny scene

Each lesson in `src/data/clips.ts` has `videoSrc`, vocab (shown before play), timed `subtitles` with `highlightIds`, and a `quiz`.

```bash
# After adding a new file to clips/
cp "clips/Your Clip.mp4" public/clips/your-clip.mp4
ffmpeg -y -ss 2 -i public/clips/your-clip.mp4 -frames:v 1 public/clips/your-clip.jpg
```

Then add an entry in `src/data/clips.ts` with `videoSrc` / `poster` pointing at those paths, and time your captions in seconds.
