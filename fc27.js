import { byId } from './model.js';
/** Do NOT infer permanent development from FC27's form-driven Dynamic OVR. */
export const isFC27 = (edition) => /^FC\s*27$/i.test(edition.trim());
export function isFC27Player(s, playerId) { const p = byId(s.players, playerId); return isFC27(byId(s.careers, p.careerId).edition); }
export function reliableDevelopmentOVR(s, x) { return isFC27Player(s, x.playerId) ? x.baselineOvr ?? null : x.ovr; }
export function ratingHistory(s, playerId) { return s.snapshots.filter(x => x.playerId === playerId).sort((a, b) => a.date.localeCompare(b.date)).map(x => ({ date: x.date, current: x.dynamicOvr ?? x.ovr, baseline: reliableDevelopmentOVR(s, x), baselinePosition: x.baselinePosition ?? x.position, form: x.form ?? null, morale: x.morale ?? null, matchFitness: x.matchFitness ?? null })); }
export function latestLoan(s, pid, journeyId) { return s.snapshots.filter(x => x.playerId === pid && x.loanStatus != null && s.seasons.some(se => se.id === x.seasonId && se.journeyId === journeyId)).sort((a, b) => a.date.localeCompare(b.date)).at(-1) ?? null; }
