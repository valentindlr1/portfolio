// La misma regla que usa el chat de Muebles del Estero, en minutos.
export const OPEN_MIN = 1;
export const COOLDOWN_MIN = 30;

/**
 * @param {number|null} seenAgo     minutos desde que la persona vio el chat (null: nunca)
 * @param {number|null} notifiedAgo minutos desde el último email (null: nunca)
 */
export function shouldNotify({ seenAgo, notifiedAgo }) {
  if (seenAgo !== null && seenAgo < OPEN_MIN) return { send: false, reason: "open" };
  const sawLastEmail = seenAgo !== null && notifiedAgo !== null && seenAgo < notifiedAgo;
  if (notifiedAgo !== null && !sawLastEmail && notifiedAgo < COOLDOWN_MIN) return { send: false, reason: "cooldown" };
  if (sawLastEmail) return { send: true, reason: "cameBack" };
  return { send: true, reason: notifiedAgo === null ? "first" : "longAgo" };
}
