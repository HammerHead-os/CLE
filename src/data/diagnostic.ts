import type { QuizQuestion } from '../lib/types'

export const diagnosticQuestions: QuizQuestion[] = [
  {
    id: 'd1',
    prompt: 'What does 「你好」 mean?',
    jyutping: 'néih hóu',
    options: ['Goodbye', 'Hello', 'Thank you'],
    correctIndex: 1,
  },
  {
    id: 'd2',
    prompt: '「唔該」 is used to say…',
    jyutping: 'm̀h gōi',
    options: ['I love you', 'Please / excuse me / thanks', 'Good night'],
    correctIndex: 1,
  },
  {
    id: 'd3',
    prompt: 'How do you say “I” in Cantonese?',
    jyutping: 'ngóh',
    options: ['你 (néih)', '我 (ngóh)', '佢 (kéuih)'],
    correctIndex: 1,
  },
  {
    id: 'd4',
    prompt: '「食咗飯未？」 roughly means…',
    jyutping: 'sihk jó faahn meih? (Have you eaten?)',
    options: ['Have you eaten yet?', 'Where do you live?', 'What time is it?'],
    correctIndex: 0,
  },
  {
    id: 'd5',
    prompt: '「飲茶」 means…',
    jyutping: 'yám chàh',
    options: ['Drink tea / yum cha', 'Go to sleep', 'Take a bus'],
    correctIndex: 0,
  },
  {
    id: 'd6',
    prompt: '「好靚」 most naturally means…',
    jyutping: 'hóu leng',
    options: ['Very expensive', 'Very beautiful / nice', 'Very tired'],
    correctIndex: 1,
  },
]
