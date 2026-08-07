import type { ClipLesson } from '../lib/types'

export const clips: ClipLesson[] = [
  {
    id: 'insult-cantonese',
    title: 'How to insult someone in Cantonese',
    description:
      'A TVB period-drama rant packed with classic Cantonese digs — learn the words first, then catch them in the clip.',
    type: 'reel',
    level: 'intermediate',
    videoSrc: '/clips/insult-cantonese.mp4',
    poster: '/clips/insult-cantonese.jpg',
    durationLabel: '0:35',
    vocab: [
      {
        id: 'mei-sum',
        characters: '眉心',
        jyutping: 'mèih sām',
        meaning: 'Between the eyebrows / brow center',
      },
      {
        id: 'wan-hei',
        characters: '運氣',
        jyutping: 'wahn hei',
        meaning: 'Fortune / luck',
      },
      {
        id: 'ga-coi',
        characters: '家財',
        jyutping: 'gā chòih',
        meaning: 'Family fortune / wealth',
      },
      {
        id: 'haak-sei',
        characters: '客死異鄉',
        jyutping: 'haak séi yih hēung',
        meaning: 'Die away from home (dramatic curse)',
      },
      {
        id: 'syu-muk',
        characters: '鼠目',
        jyutping: 'syú muhk',
        meaning: 'Mousy / beady eyes (insult)',
      },
      {
        id: 'nei-gam',
        characters: '你敢',
        jyutping: 'néih gám',
        meaning: 'How dare you!',
      },
    ],
    subtitles: [
      {
        start: 0,
        end: 4.5,
        cantonese: '你嘅運氣喺眉心之間。',
        english: 'Your fortune lies between your brows.',
        highlightIds: ['wan-hei', 'mei-sum'],
      },
      {
        start: 4.5,
        end: 10,
        cantonese: '眉宇唔好，就會散盡家財。',
        english: "If they're not delicate, you'll squander your family fortune.",
        highlightIds: ['ga-coi'],
      },
      {
        start: 10,
        end: 16,
        cantonese: '你會客死異鄉！',
        english: "You'll die away from home.",
        highlightIds: ['haak-sei'],
      },
      {
        start: 16,
        end: 22,
        cantonese: '樣衰似女人，遲早會受傷。',
        english: "You look like a woman, you'll be injured.",
        highlightIds: [],
      },
      {
        start: 22,
        end: 27.5,
        cantonese: '你個桶頭、鼠目！',
        english: 'You have a bucket head, mousy eyes!',
        highlightIds: ['syu-muk'],
      },
      {
        start: 27.5,
        end: 32.5,
        cantonese: '雞獸狗肚、桶腰！',
        english: 'Chicken beast, dog stomach and bucket waist!',
        highlightIds: [],
      },
      {
        start: 32.5,
        end: 36,
        cantonese: '你敢！',
        english: 'How dare you!',
        highlightIds: ['nei-gam'],
      },
    ],
    quiz: [
      {
        id: 'i1',
        prompt: '「眉心」 means…',
        jyutping: 'mèih sām',
        options: ['Between the eyebrows', 'The ear', 'The foot'],
        correctIndex: 0,
      },
      {
        id: 'i2',
        prompt: '「運氣」 means…',
        jyutping: 'wahn hei',
        options: ['Food', 'Fortune / luck', 'Weather'],
        correctIndex: 1,
      },
      {
        id: 'i3',
        prompt: '「你敢」 means…',
        jyutping: 'néih gám',
        options: ['Thank you', 'How dare you!', 'Good morning'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'beijing-love-scene',
    title: 'From Beijing with Love — funny scene',
    description:
      'Stephen Chow comedy: rain, a weird gun, and frantic first-aid Cantonese.',
    type: 'movie',
    level: 'beginner',
    videoSrc: '/clips/beijing-love-scene.mp4',
    poster: '/clips/beijing-love-scene.jpg',
    durationLabel: '0:51',
    vocab: [
      {
        id: 'lok-jyu',
        characters: '落雨',
        jyutping: 'lohk yúh',
        meaning: 'To rain / raining',
      },
      {
        id: 'coeng',
        characters: '窗',
        jyutping: 'chēung',
        meaning: 'Window',
      },
      {
        id: 'coeng-kiu',
        characters: '槍',
        jyutping: 'chēung',
        meaning: 'Gun',
      },
      {
        id: 'se',
        characters: '射',
        jyutping: 'seh',
        meaning: 'To shoot',
      },
      {
        id: 'hau',
        characters: '後',
        jyutping: 'hauh',
        meaning: 'Back / backward',
      },
      {
        id: 'cin',
        characters: '前',
        jyutping: 'chìhn',
        meaning: 'Front / forward',
      },
      {
        id: 'lau-hyut',
        characters: '流血',
        jyutping: 'làuh hyut',
        meaning: 'To bleed / bleeding',
      },
    ],
    subtitles: [
      {
        start: 0,
        end: 5,
        cantonese: '落雨喇，等我閂窗先。',
        english: "It's raining, let me close the window first.",
        highlightIds: ['lok-jyu', 'coeng'],
      },
      {
        start: 5,
        end: 12,
        cantonese: '呢把槍好特別。',
        english: 'This gun is very special.',
        highlightIds: ['coeng-kiu'],
      },
      {
        start: 12,
        end: 20,
        cantonese: '吓？你點解中槍呀？',
        english: "What's up? Why are you shot?",
        highlightIds: ['coeng-kiu'],
      },
      {
        start: 20,
        end: 32,
        cantonese: '佢會射！',
        english: 'It shoots!',
        highlightIds: ['se'],
      },
      {
        start: 32,
        end: 42,
        cantonese: '佢會先射後，再射前！',
        english: 'It shoots backward first, then forward!',
        highlightIds: ['se', 'hau', 'cin'],
      },
      {
        start: 42,
        end: 52,
        cantonese: '你流血呀，蓋住先！',
        english: 'You are bleeding, cover it first!',
        highlightIds: ['lau-hyut'],
      },
    ],
    quiz: [
      {
        id: 'b1',
        prompt: '「落雨」 means…',
        jyutping: 'lohk yúh',
        options: ['Raining', 'Sunny', 'Snowing'],
        correctIndex: 0,
      },
      {
        id: 'b2',
        prompt: '「槍」 means…',
        jyutping: 'chēung',
        options: ['Window', 'Gun', 'Hat'],
        correctIndex: 1,
      },
      {
        id: 'b3',
        prompt: '「流血」 means…',
        jyutping: 'làuh hyut',
        options: ['To smile', 'To bleed', 'To sleep'],
        correctIndex: 1,
      },
    ],
  },
]

export function getClip(id: string): ClipLesson | undefined {
  return clips.find((c) => c.id === id)
}
