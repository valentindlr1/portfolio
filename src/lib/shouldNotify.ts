// La misma regla que usa el chat de Muebles del Estero, en minutos.
export const OPEN_MIN = 1;
export const COOLDOWN_MIN = 30;

export interface ChatState {
  /** Minutos desde que la persona vio el chat (null: nunca). */
  seenAgo: number | null;
  /** Minutos desde el último email (null: nunca). */
  notifiedAgo: number | null;
}

export type SkipReason = "open" | "cooldown";
export type SendReason = "cameBack" | "first" | "longAgo";
export type Reason = SkipReason | SendReason;

// Cada motivo va con una sola respuesta: { send: true, reason: "cooldown" } no compila.
export type Decision = { send: false; reason: SkipReason } | { send: true; reason: SendReason };

export function shouldNotify({ seenAgo, notifiedAgo }: ChatState): Decision {
  if (seenAgo !== null && seenAgo < OPEN_MIN) return { send: false, reason: "open" };
  const sawLastEmail = seenAgo !== null && notifiedAgo !== null && seenAgo < notifiedAgo;
  if (notifiedAgo !== null && !sawLastEmail && notifiedAgo < COOLDOWN_MIN) return { send: false, reason: "cooldown" };
  if (sawLastEmail) return { send: true, reason: "cameBack" };
  return { send: true, reason: notifiedAgo === null ? "first" : "longAgo" };
}
