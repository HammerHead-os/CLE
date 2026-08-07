import type { WrittenLesson } from '../lib/types'

export const writtenLessons: WrittenLesson[] = [
  {
    id: 'harbour-morning',
    title: 'Harbour Morning',
    source: 'CantoClip Reader',
    description: 'A short beginner novel excerpt about waking up by Victoria Harbour.',
    level: 'beginner',
    type: 'novel',
    coverHue: 190,
    mark: '文',
    vocab: [
      {
        id: 'gam-jat',
        characters: '今日',
        jyutping: 'gāmyaht',
        meaning: 'Today',
      },
      {
        id: 'hou-tin',
        characters: '好天',
        jyutping: 'hóu tīn',
        meaning: 'Nice weather / sunny day',
      },
      {
        id: 'hoi',
        characters: '海',
        jyutping: 'hói',
        meaning: 'Sea / harbour',
      },
      {
        id: 'lok-gau',
        characters: '落街',
        jyutping: 'lohk gāai',
        meaning: 'Go downstairs / go out onto the street',
      },
    ],
    paragraph:
      '今日係好天。阿明望出窗外，見到藍藍嘅海。佢決定落街行一轉，呼吸新鮮空氣，再去買杯暖暖嘅奶茶。',
    highlightIds: ['gam-jat', 'hou-tin', 'hoi', 'lok-gau'],
    quiz: [
      {
        id: 'n1',
        prompt: '「今日」 means…',
        jyutping: 'gāmyaht',
        options: ['Yesterday', 'Today', 'Tonight'],
        correctIndex: 1,
      },
      {
        id: 'n2',
        prompt: '「海」 means…',
        jyutping: 'hói',
        options: ['Mountain', 'Sea / harbour', 'School'],
        correctIndex: 1,
      },
      {
        id: 'n3',
        prompt: '「落街」 means…',
        jyutping: 'lohk gāai',
        options: ['Stay in bed', 'Go out onto the street', 'Cook dinner'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'night-tram',
    title: 'Night Tram',
    source: 'CantoClip Reader',
    description: 'An intermediate novel slice of city life on a late tram ride.',
    level: 'intermediate',
    type: 'novel',
    coverHue: 12,
    mark: '文',
    vocab: [
      {
        id: 'din-ce',
        characters: '電車',
        jyutping: 'dihnchē',
        meaning: 'Tram',
      },
      {
        id: 'je-maan',
        characters: '夜晚',
        jyutping: 'yehmáahn',
        meaning: 'Night / evening',
      },
      {
        id: 'dang-gwong',
        characters: '燈光',
        jyutping: 'dānggwōng',
        meaning: 'Lights / lamplight',
      },
      {
        id: 'sei-seung',
        characters: '思索',
        jyutping: 'sīsok',
        meaning: 'To ponder / think deeply',
      },
    ],
    paragraph:
      '夜晚嘅電車慢慢駛過灣仔。窗外燈光一閃一閃，好似同乘客傾偈。阿欣靠住窗，輕輕思索聽日要講嘅說話，心裏面既緊張又期待。',
    highlightIds: ['je-maan', 'din-ce', 'dang-gwong', 'sei-seung'],
    quiz: [
      {
        id: 't1',
        prompt: '「電車」 means…',
        jyutping: 'dihnchē',
        options: ['Bus', 'Tram', 'Plane'],
        correctIndex: 1,
      },
      {
        id: 't2',
        prompt: '「夜晚」 means…',
        jyutping: 'yehmáahn',
        options: ['Morning', 'Night / evening', 'Noon'],
        correctIndex: 1,
      },
      {
        id: 't3',
        prompt: '「思索」 means…',
        jyutping: 'sīsok',
        options: ['To shout', 'To ponder / think', 'To run'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'mtr-delay-article',
    title: 'MTR delay during morning peak',
    source: 'HK Transit Brief',
    description: 'A short news-style article about a morning train delay.',
    level: 'intermediate',
    type: 'article',
    coverHue: 205,
    mark: '章',
    vocab: [
      {
        id: 'dit-lou',
        characters: '鐵路',
        jyutping: 'tit lou',
        meaning: 'Railway',
      },
      {
        id: 'cyun-ce',
        characters: '列車',
        jyutping: 'liht chē',
        meaning: 'Train',
      },
      {
        id: 'yin-ci',
        characters: '延誤',
        jyutping: 'yìhn mouh',
        meaning: 'Delay',
      },
      {
        id: 'sing-hak',
        characters: '乘客',
        jyutping: 'sing haak',
        meaning: 'Passenger(s)',
      },
      {
        id: 'fung-fung',
        characters: '高峰',
        jyutping: 'gōu fūng',
        meaning: 'Peak (rush hour)',
      },
    ],
    paragraph:
      '今日早上高峰時段，港鐵一條主要鐵路出現訊號故障，部分列車延誤大約十五分鐘。公司呼籲乘客預留多啲時間出門，並且留意車站廣播同手機應用程式嘅最新通知。',
    highlightIds: ['fung-fung', 'dit-lou', 'cyun-ce', 'yin-ci', 'sing-hak'],
    quiz: [
      {
        id: 'a1',
        prompt: '「延誤」 means…',
        jyutping: 'yìhn mouh',
        options: ['Discount', 'Delay', 'Exit'],
        correctIndex: 1,
      },
      {
        id: 'a2',
        prompt: '「乘客」 means…',
        jyutping: 'sing haak',
        options: ['Drivers', 'Passengers', 'Stations'],
        correctIndex: 1,
      },
      {
        id: 'a3',
        prompt: '「列車」 means…',
        jyutping: 'liht chē',
        options: ['Taxi', 'Train', 'Ferry'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'typhoon-newspaper',
    title: 'Typhoon signal may rise tonight',
    source: 'South China Morning Brief',
    description: 'A newspaper-style weather bulletin for Hong Kong.',
    level: 'beginner',
    type: 'newspaper',
    coverHue: 220,
    mark: '報',
    vocab: [
      {
        id: 'fung-bou',
        characters: '風暴',
        jyutping: 'fūng bou',
        meaning: 'Storm',
      },
      {
        id: 'tin-hei',
        characters: '天氣',
        jyutping: 'tīn hei',
        meaning: 'Weather',
      },
      {
        id: 'ging-gou',
        characters: '警告',
        jyutping: 'gíng gou',
        meaning: 'Warning',
      },
      {
        id: 'ceot-mun',
        characters: '出門',
        jyutping: 'chēut mùhn',
        meaning: 'Go out / leave home',
      },
      {
        id: 'hou-sam',
        characters: '小心',
        jyutping: 'síu sām',
        meaning: 'Be careful',
      },
    ],
    paragraph:
      '天文台表示，今晚天氣轉壞，有機會發出更高風暴警告。市民如果唔使出門，最好留喺屋企；如果一定要出街，就要小心落雨同大風，帶備雨傘同留意最新消息。',
    highlightIds: ['tin-hei', 'fung-bou', 'ging-gou', 'ceot-mun', 'hou-sam'],
    quiz: [
      {
        id: 'p1',
        prompt: '「天氣」 means…',
        jyutping: 'tīn hei',
        options: ['Traffic', 'Weather', 'Food'],
        correctIndex: 1,
      },
      {
        id: 'p2',
        prompt: '「警告」 means…',
        jyutping: 'gíng gou',
        options: ['Festival', 'Warning', 'Holiday'],
        correctIndex: 1,
      },
      {
        id: 'p3',
        prompt: '「小心」 means…',
        jyutping: 'síu sām',
        options: ['Be careful', 'Be late', 'Be hungry'],
        correctIndex: 0,
      },
    ],
  },
]

export const novels = writtenLessons

export function getWrittenLesson(id: string): WrittenLesson | undefined {
  return writtenLessons.find((n) => n.id === id)
}

export function getNovel(id: string): WrittenLesson | undefined {
  return getWrittenLesson(id)
}
