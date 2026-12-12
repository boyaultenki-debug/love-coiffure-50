// =============================================================================
// Calcul « Ouvert maintenant / Fermé » à l'heure de Paris (côté navigateur).
// Fonctions pures : alimentées par site.hours, aucune donnée en dur ici.
// =============================================================================
import { site, formatTime } from '../data/site';

const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

/** Jour (0 = dim) et minutes écoulées depuis minuit, heure de Paris. */
export function parisNow(date = new Date()): { jsDay: number; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Paris',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return {
    jsDay: days.indexOf(get('weekday')),
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  };
}

export interface OpenState {
  open: boolean;
  label: string;
  jsDay: number;
  minutes: number;
}

export function openState(date = new Date()): OpenState {
  const { jsDay, minutes } = parisNow(date);
  const byDay = (d: number) => site.hours.find((h) => h.jsDay === d);
  const today = byDay(jsDay);

  if (today?.open && today.close) {
    const o = toMin(today.open);
    const c = toMin(today.close);
    if (minutes >= o && minutes < c) {
      const left = c - minutes;
      const label = left <= 30
        ? `Ouvert · ferme à ${formatTime(today.close)}`
        : `Ouvert maintenant · jusqu’à ${formatTime(today.close)}`;
      return { open: true, label, jsDay, minutes };
    }
    if (minutes < o) {
      return { open: false, label: `Fermé · ouvre à ${formatTime(today.open)}`, jsDay, minutes };
    }
  }
  // Prochaine ouverture
  for (let i = 1; i <= 7; i++) {
    const d = (jsDay + i) % 7;
    const next = byDay(d);
    if (next?.open) {
      const when = i === 1 ? 'demain' : next.day.toLowerCase();
      return { open: false, label: `Fermé · ouvre ${when} à ${formatTime(next.open)}`, jsDay, minutes };
    }
  }
  return { open: false, label: 'Fermé', jsDay, minutes };
}
