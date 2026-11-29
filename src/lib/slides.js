import { app } from './store.svelte.js';

// Vorgaben für die Folien; eigene Texte werden in den Einstellungen gespeichert.
export const DEFAULT_SLIDES = [
  {
    id: 'start',
    name: 'Stundenbeginn',
    presets: [30, 60, 120],
    de: { title: 'Schön, dass ihr da seid!', items: ['Buch, Heft und Stifte bereitlegen', 'Auf den Platz setzen', 'Leise werden – gleich geht es los'] },
    en: { title: 'Welcome – let’s get ready!', items: ['Get your book, exercise book and pens ready', 'Take your seat', 'Quiet please – we’re about to start'] },
  },
  {
    id: 'group',
    name: 'Gruppenarbeit',
    presets: [300, 600, 900],
    de: { title: 'Zeit für Gruppenarbeit', items: ['Gruppen bilden und zusammensetzen', 'Aufgaben in der Gruppe verteilen', 'Ergebnisse festhalten'] },
    en: { title: 'Time for group work', items: ['Get into your groups', 'Share out the tasks', 'Write down your results'] },
  },
  {
    id: 'break',
    name: 'Zwischenpause',
    presets: [120, 180, 240],
    de: { title: 'Kurze Pause', items: ['Fenster öffnen', 'Einen Schluck trinken', 'Aufstehen und strecken'] },
    en: { title: 'Short break', items: ['Open the windows', 'Have a drink of water', 'Stand up and stretch'] },
  },
  {
    id: 'end',
    name: 'Stundenende',
    presets: [60, 120],
    de: { title: 'Gut gemacht für heute!', items: ['Hausaufgabe notieren', 'Platz aufräumen', 'Stuhl hochstellen'] },
    en: { title: 'Well done today!', items: ['Write down your homework', 'Tidy up your desk', 'Put your chair up'] },
  },
];

// Gespeicherte Texte (falls bearbeitet) über die Vorgaben legen.
export function slides() {
  const own = app.data.settings.slides ?? {};
  return DEFAULT_SLIDES.map((d) => ({ ...d, de: own[d.id]?.de ?? d.de, en: own[d.id]?.en ?? d.en }));
}

export function saveSlideText(id, lang, text) {
  if (!app.data.settings.slides) app.data.settings.slides = {};
  if (!app.data.settings.slides[id]) app.data.settings.slides[id] = {};
  app.data.settings.slides[id][lang] = text;
}

export function resetSlideText(id, lang) {
  if (app.data.settings.slides?.[id]) delete app.data.settings.slides[id][lang];
}

export const fmtSecs = (s) => (s < 60 ? `${s} Sek` : `${s / 60} Min`);
