import type { ScreenName } from '../game/navigation'

export type HelpId = ScreenName | 'recovery'

export type HelpBlock = {
  title: string
  paragraphs: string[]
}

export const GUIDE_SOURCE = 'https://luegen-ohne-limit.de/pages/spielanleitung'

export const pageHelp: Record<HelpId, HelpBlock> = {
  home: {
    title: 'Dieses Telefon',
    paragraphs: [
      'Ein Gerät wird herumgereicht. Diese App zeigt Karte, Würfel und Zeit. Namen und Punkte schreibt ihr selbst auf.',
      'Fortsetzen holt das laufende Spiel zurück. Neues Spiel leert die gezogenen Karten, fragt aber vorher nach.',
      'Der Spielstand liegt im Browser dieses Geräts, nur für diese Seite. Es gibt kein Konto und keinen Server.',
    ],
  },
  settings: {
    title: 'Einstellungen',
    paragraphs: [
      'Hell, Dunkel oder Automatisch gilt nur auf diesem Gerät und bleibt nach dem Schließen erhalten.',
      'Neues Spiel legt alle Karten zurück. Der bisherige Stapel ist danach weg.',
      'Die Darstellung ändert nichts an den schon gezogenen Karten.',
    ],
  },
  difficulty: {
    title: 'Würfel und Stufe',
    paragraphs: [
      'In dieser App gilt: 1 und 2 sind Einfach, 3 und 4 Mittel, 5 und 6 Schwer. Einfach gibt 1 Punkt, Mittel 2, Schwer 3. Digital würfeln oder die Stufe selbst antippen.',
      'Am Tisch fängt die jüngste Person an. Danach geht es im Uhrzeigersinn weiter.',
      'Eine gezogene Karte ist sofort verbraucht, auch wenn ihr die Runde abbrecht.',
    ],
  },
  question: {
    title: 'Die Frage',
    paragraphs: [
      'Die Frage laut vorlesen. Jemand nennt eine Zahl auf dem Zahlenboard, ehrlich oder als Bluff.',
      'Die nächste Person glaubt das und muss höher bieten, oder sie zweifelt an.',
      'Erst beim Zweifel kommt die Herausforderung. Zurück zur Auswahl würfelt neu, die Karte bleibt weg.',
    ],
  },
  timer: {
    title: 'Die Zeit',
    paragraphs: [
      '1–14 Antworten sind eine Minute, ab 15 sind es zwei. Die Zeit läuft erst nach Start.',
      'Ab zehn Sekunden pulsiert die Uhr. Ein Ton kommt in den letzten fünf Sekunden und bei Zeit ist um.',
      'Weiter beendet die Runde und geht zurück zu Würfel und Stufe. Wer die Antworten schafft, bekommt die Punkte der Stufe: 1, 2 oder 3. Sonst die Person, die gezweifelt hat.',
    ],
  },
  empty: {
    title: 'Stapel leer',
    paragraphs: [
      'In dieser Stufe ist keine Karte mehr übrig. Die anderen Stufen sind davon nicht betroffen.',
      'Es wird nicht neu gemischt. Nur ein neues Spiel legt alle Karten zurück.',
    ],
  },
  instructions: {
    title: 'Ganze Anleitung',
    paragraphs: [
      'Das ist die vollständige Anleitung. Das kleine i auf den anderen Seiten zeigt nur den Schritt, den ihr gerade spielt.',
    ],
  },
  recovery: {
    title: 'Spielstand unlesbar',
    paragraphs: [
      'Der gespeicherte Stand in diesem Browser lässt sich nicht lesen. Er wird nicht von allein gelöscht.',
      'Neues Spiel ersetzt ihn. Vorher ist davon nichts mehr benutzbar.',
    ],
  },
}

export const fullGuide: Array<{ heading: string; paragraphs: string[] }> = [
  {
    heading: 'Worum es geht',
    paragraphs: [
      'Ihr bietet darauf, wie viele Antworten ihr zu einer Frage nennen könnt. Wer mitbietet, muss höher gehen. Wer nicht glaubt, verlangt den Beweis.',
      'Gut ab drei Personen, möglich mit mehr, auch in Teams. Gedacht ab 14 Jahren. Eine Partie dauert meist eine halbe bis anderthalb Stunden.',
    ],
  },
  {
    heading: 'Eine Runde',
    paragraphs: [
      'Die jüngste Person beginnt und würfelt. Die Zahl bestimmt die Stufe der Frage.',
      'Die Karte wird laut vorgelesen. Alle Fragen laufen auf „Wie viele … kannst du nennen?“ hinaus.',
      'Auf dem Zahlenboard trägt man eine Zahl ein. Wer nichts weiß, darf lügen.',
      'Reihum, im Uhrzeigersinn: glauben und eine größere Zahl nennen, oder anzweifeln.',
      'Beim Zweifel muss die Person davor so viele passende Antworten sagen, wie sie behauptet hat, bevor die Zeit um ist.',
    ],
  },
  {
    heading: 'Würfel in dieser App',
    paragraphs: [
      '1 und 2: Einfach. 3 und 4: Mittel. 5 und 6: Schwer.',
      'Ihr könnt den Würfel hier drehen oder einen echten Würfel benutzen und die Stufe antippen.',
    ],
  },
  {
    heading: 'Zeit',
    paragraphs: [
      'Diese App ersetzt die Sanduhr. Bei 1 bis 14 Antworten läuft eine Minute, ab 15 Antworten zwei Minuten.',
      'Start erst, wenn ihr bereit seid. Ab zehn Sekunden wird die Anzeige rot und pulsiert. Getönt wird erst in den letzten fünf Sekunden.',
      'Weiter schickt euch zurück zu Würfel und Stufe. Die Karte bleibt gezogen.',
    ],
  },
  {
    heading: 'Punkte',
    paragraphs: [
      'Einfach ist 1 Punkt, Mittel 2 und Schwer 3.',
      'Klappt der Beweis rechtzeitig, erhält die geforderte Person diese Punkte. Klappt er nicht, erhält sie die Person, die gezweifelt hat.',
      'Gewonnen hat, wer zuerst 300 Punkte erreicht. Diese App rechnet nicht mit. Den Stand schreibt ihr selbst auf.',
    ],
  },
  {
    heading: 'Speicher',
    paragraphs: [
      'Gezogene Karten, die aktuelle Frage und eine laufende Zeit bleiben im Browser dieses Geräts. Nach dem Schließen reicht Fortsetzen.',
      'Das gilt nur für diese Seite auf diesem Gerät. Ein anderes Handy sieht den Stand nicht.',
    ],
  },
]
