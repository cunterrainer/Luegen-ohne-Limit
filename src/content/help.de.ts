import type { Difficulty } from '../domain/types'
import type { HelpBlock, HelpId } from './help'

export const pageHelp: Record<HelpId, HelpBlock> = {
  home: {
    title: 'Startseite',
    paragraphs: [
      'Die App begleitet ein Spiel auf einem Handy. Sie zeigt Frage, Würfel und Zeit. Punkte schreibt ihr selbst auf.',
      'Mit Fortsetzen geht es dort weiter, wo ihr aufgehört habt. Neues Spiel setzt alle Karten zurück, fragt vorher aber nach.',
      'Nach rechts wischen geht eine Seite zurück, wie der Zurück-Knopf.',
      'Der Spielstand bleibt in diesem Browser auf diesem Gerät. Es gibt kein Konto und keinen Server.',
    ],
  },
  settings: {
    title: 'Einstellungen',
    paragraphs: [
      'Sprache und Darstellung wählst du hier. Beides bleibt auf diesem Gerät erhalten.',
      'Neues Spiel setzt alle gezogenen Karten zurück. Den bisherigen Stapel gibt es danach nicht mehr.',
      'Sprache und Darstellung ändern nichts an den Karten, die schon gezogen sind.',
    ],
  },
  players: {
    title: 'Namen',
    paragraphs: [
      'Namen sind freiwillig. Ohne sie bietet ihr einfach im Uhrzeigersinn.',
      'Ab drei Namen tippt ihr bei der ersten Karte an, wer sie gezogen hat. Diese Person fängt an, der Rest wird ausgelost. Die Reihenfolge gilt für die ganze Karte und beginnt danach von vorn.',
      'Bei jeder weiteren Karte fängt die nächste Person im Uhrzeigersinn an. Soll jemand anderes anfangen, tippt auf den Namen. Dann wird neu gelost, und mit Rückgängig kommt die alte Reihenfolge zurück.',
      'Die Namen bleiben auf diesem Gerät, auch nach einem neuen Spiel. Hier könnt ihr sie am Griff verschieben, wenn ihr euch umsetzt, oder löschen.',
    ],
  },
  difficulty: {
    title: 'Würfel und Stufe',
    paragraphs: [
      'Eine 1 oder 2 ergibt Einfach (10 Punkte), 3 oder 4 Mittel (20 Punkte), 5 oder 6 Schwer (30 Punkte).',
      'Du kannst am Handy würfeln oder einen echten Würfel nehmen und die Stufe selbst antippen.',
      'Die Person, die am jüngsten ist, fängt an. Danach geht es im Uhrzeigersinn weiter.',
    ],
  },
  question: {
    title: 'Die Frage',
    paragraphs: [
      'Lies die Frage laut vor. Dann nennt jemand eine Zahl auf dem Zahlenboard, ehrlich oder als Bluff.',
      'Die nächste Person glaubt die Zahl und bietet höher, oder sie zweifelt.',
      'Habt ihr mindestens drei Namen eingetragen, steht unter der Frage, in welcher Reihenfolge ihr bietet. Fängt jemand anderes an, tippt auf den Namen. Bei Nächste Karte fängt dieselbe Person noch einmal an.',
      'Erst beim Zweifel geht es zur Challenge. Mit Nächste Karte kommt eine neue Frage aus derselben Stufe. Gezogene Karten bleiben gezogen, auch wenn ihr die Runde abbrecht.',
    ],
  },
  timer: {
    title: 'Die Zeit',
    paragraphs: [
      'Bei 1 bis 14 Antworten habt ihr eine Minute, ab 15 zwei. Die Zeit läuft erst, wenn du Start drückst. Über der Uhr steht immer, welche Zeit gewählt ist.',
      'In den letzten zehn Sekunden pulsiert die Anzeige rot. In den letzten fünf Sekunden gibt es einen Ton, und wenn die Zeit um ist, noch einen.',
      'Wer mag, tippt bei jeder genannten Antwort auf den Zähler. Er ist nur eine Hilfe und wird nicht gewertet.',
      'Weiter bringt euch zurück zu Würfel und Stufe. Schafft die Person die Antworten, bekommt sie die Punkte der Stufe. Sonst bekommt die Person, die gezweifelt hat, die Punkte.',
    ],
  },
  empty: {
    title: 'Stapel leer',
    paragraphs: [
      'In dieser Stufe sind alle Karten schon gezogen. Die anderen Stufen sind davon nicht betroffen.',
      'Der Stapel wird nicht neu gemischt. Nur ein neues Spiel setzt die Karten zurück.',
    ],
  },
  instructions: {
    title: 'Anleitung',
    paragraphs: [
      'Hier steht die ganze Anleitung. Das kleine i auf den anderen Seiten erklärt nur die Stelle, an der du gerade bist.',
    ],
  },
  recovery: {
    title: 'Spielstand nicht lesbar',
    paragraphs: [
      'Der gespeicherte Spielstand in diesem Browser lässt sich nicht lesen. Die App löscht ihn nicht von selbst.',
      'Mit Neues Spiel wird er ersetzt. Vorher lässt sich damit nichts mehr weiterspielen.',
    ],
  },
}

export const guideIntro: string[] = [
  'Ihr bietet darauf, wie viele Antworten ihr zu einer Frage nennen könnt. Wer mitbietet, muss höher gehen. Wer nicht glaubt, fordert zur Challenge heraus.',
  'Ab drei Personen macht es Spaß, mit mehr geht es auch. Empfohlen ab 14 Jahren. Eine Partie dauert meist 30 bis 90 Minuten.',
]

export const guideSteps: Array<{ title: string; text: string }> = [
  { title: 'Würfeln', text: 'Die jüngste Person beginnt und würfelt. Die Zahl bestimmt die Stufe der Frage.' },
  { title: 'Frage vorlesen', text: 'Die Frage wird laut vorgelesen. Sie fragt immer, wie viele Antworten jemand nennen kann.' },
  { title: 'Zahl eintragen', text: 'Auf dem Zahlenboard trägt man eine Zahl ein. Wer keine Ahnung hat, darf auch lügen.' },
  { title: 'Bieten oder zweifeln', text: 'Reihum, im Uhrzeigersinn oder in der ausgelosten Reihenfolge: entweder glauben und eine größere Zahl nennen, oder anzweifeln.' },
  { title: 'Challenge', text: 'Beim Zweifel muss die Person ihre Zahl in der Zeit belegen, also so viele passende Antworten nennen.' },
]

export const guideDiceRows: Array<{ difficulty: Difficulty; faces: string; points: string }> = [
  { difficulty: 'easy', faces: '1 und 2', points: '10 Punkte' },
  { difficulty: 'medium', faces: '3 und 4', points: '20 Punkte' },
  { difficulty: 'hard', faces: '5 und 6', points: '30 Punkte' },
]

export const guideDicePointsNotes: string[] = [
  'Ihr könnt den Würfel in der App drehen oder einen echten Würfel nehmen und die Stufe antippen.',
  'Schafft die gefragte Person die Antworten rechtzeitig, bekommt sie die Punkte. Schafft sie es nicht, bekommt die Person, die gezweifelt hat, die Punkte.',
  'Ziel sind 300 Punkte. Die App zählt nicht mit, den Stand schreibt ihr selbst auf.',
]

export const guideTimeChips: Array<{ label: string; detail: string }> = [
  { label: '1 bis 14', detail: '60 Sekunden' },
  { label: '15+', detail: '120 Sekunden' },
]

export const guideTime: string[] = [
  'Die App ersetzt die Sanduhr. Über der Uhr steht immer, welche Zeit gewählt ist. Start erst drücken, wenn alle bereit sind.',
  'Ab zehn Sekunden färbt sich die Anzeige rot und pulsiert. Den Ton hört man in den letzten fünf Sekunden.',
  'Wer möchte, zählt die Antworten mit dem Zähler mit. Er ist freiwillig und wird nicht gewertet.',
  'Weiter bringt euch zurück zu Würfel und Stufe. Die Karte bleibt dabei verbraucht.',
]

export const guideStorage: string[] = [
  'Gezogene Karten, die aktuelle Frage und eine laufende Zeit bleiben im Browser dieses Geräts gespeichert. Nach dem Schließen holt Fortsetzen alles zurück.',
  'Das gilt nur für diese Seite auf diesem Gerät. Ein anderes Handy sieht den Stand nicht.',
  'Eingetragene Namen bleiben ebenfalls nur hier gespeichert, bis ihr sie entfernt.',
]
