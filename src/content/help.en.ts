import type { Difficulty } from '../domain/types'
import type { HelpBlock, HelpId } from './help'

export const pageHelp: Record<HelpId, HelpBlock> = {
  home: {
    title: 'Home',
    paragraphs: [
      'The app accompanies one game on one phone. It shows the question, the die and the time. You write down the points yourselves.',
      'Continue picks up where you left off. New game puts all cards back, but asks first.',
      'Swiping right goes back one page, just like the back button.',
      'The saved game stays in this browser on this device. There is no account and no server.',
    ],
  },
  settings: {
    title: 'Settings',
    paragraphs: [
      'Choose the language and appearance here. Both are remembered on this device.',
      'New game puts all drawn cards back. The previous deck is gone after that.',
      'Language and appearance do not change which cards have already been drawn.',
    ],
  },
  players: {
    title: 'Names',
    paragraphs: [
      'Names are optional. Without them, you simply bid clockwise.',
      'With three or more names, tap who drew the first card. That person starts and the rest is drawn at random. The order applies to the whole card and then repeats from the start.',
      'On every further card, the next person clockwise starts. If someone else should start, tap their name. The order is then drawn again, and Undo brings the old one back.',
      'The names stay on this device, even after a new game. Here you can drag them by the handle when you change seats, or delete them.',
    ],
  },
  difficulty: {
    title: 'Die and level',
    paragraphs: [
      'A 1 or 2 means Easy (10 points), 3 or 4 Medium (20 points), 5 or 6 Hard (30 points).',
      'You can roll on the phone, or use a real die and tap the level yourself.',
      'The youngest person starts. After that, play continues clockwise.',
    ],
  },
  question: {
    title: 'The question',
    paragraphs: [
      'Read the question out loud. Then someone puts a number on the number board, honestly or as a bluff.',
      'The next person believes the number and bids higher, or doubts it.',
      'If you entered at least three names, the bidding order is shown below the question. If someone else starts, tap their name. With Next card, the same person starts again.',
      'Only a doubt leads to the challenge. Next card brings a new question from the same level. Drawn cards stay drawn, even if you abandon the round.',
    ],
  },
  timer: {
    title: 'The time',
    paragraphs: [
      'For 1 to 14 answers you get one minute, from 15 on you get two. The time only runs once you press Start. The selected time is always shown above the clock.',
      'In the last ten seconds the display pulses red. In the last five seconds there is a sound, and another one when time is up.',
      'If you like, tap the counter for every answer given. It is only an aid and does not count towards the score.',
      'Next takes you back to the die and level. If the person manages the answers, they get the points for the level. Otherwise the person who doubted gets the points.',
    ],
  },
  empty: {
    title: 'Deck empty',
    paragraphs: [
      'All cards in this level have been drawn. The other levels are not affected.',
      'The deck is not reshuffled. Only a new game puts the cards back.',
    ],
  },
  instructions: {
    title: 'How to play',
    paragraphs: ['This is the full guide. The small i on the other pages only explains the part you are looking at.'],
  },
  recovery: {
    title: 'Saved game unreadable',
    paragraphs: [
      'The saved game in this browser cannot be read. The app does not delete it on its own.',
      'New game replaces it. Until then, it cannot be continued.',
    ],
  },
}

export const guideIntro: string[] = [
  'You bid on how many answers you can name for a question. To stay in, you have to go higher. If you do not believe a bid, you call for a challenge.',
  'It is fun from three people up, and works with more. Recommended for ages 14 and over. A game usually takes 30 to 90 minutes.',
]

export const guideSteps: Array<{ title: string; text: string }> = [
  { title: 'Roll', text: 'The youngest person starts and rolls. The number decides the level of the question.' },
  { title: 'Read the question', text: 'The question is read out loud. It always asks how many answers someone can name.' },
  { title: 'Enter a number', text: 'Write a number on the number board. If you have no idea, you are allowed to lie.' },
  { title: 'Bid or doubt', text: 'Taking turns, clockwise or in the random order: either believe it and name a higher number, or doubt it.' },
  { title: 'Challenge', text: 'When doubted, the person has to prove their number in time by naming that many correct answers.' },
]

export const guideDiceRows: Array<{ difficulty: Difficulty; faces: string; points: string }> = [
  { difficulty: 'easy', faces: '1 and 2', points: '10 points' },
  { difficulty: 'medium', faces: '3 and 4', points: '20 points' },
  { difficulty: 'hard', faces: '5 and 6', points: '30 points' },
]

export const guideDicePointsNotes: string[] = [
  'You can roll the die in the app, or use a real die and tap the level.',
  'If the challenged person names the answers in time, they get the points. If not, the person who doubted gets the points.',
  'The goal is 300 points. The app does not keep score, so write it down yourselves.',
]

export const guideTimeChips: Array<{ label: string; detail: string }> = [
  { label: '1 to 14', detail: '60 seconds' },
  { label: '15+', detail: '120 seconds' },
]

export const guideTime: string[] = [
  'The app replaces the hourglass. The selected time is always shown above the clock. Only press Start when everyone is ready.',
  'From ten seconds on, the display turns red and pulses. The sound plays in the last five seconds.',
  'If you like, keep track of the answers with the counter. It is optional and does not count towards the score.',
  'Next takes you back to the die and level. The card stays used.',
]

export const guideStorage: string[] = [
  'Drawn cards, the current question and a running timer are saved in the browser on this device. After closing the app, Continue brings everything back.',
  'This only applies to this page on this device. Another phone does not see the saved game.',
  'Names you entered are also saved only here, until you remove them.',
]
