import { useState } from "react";
import type { NotifiedKey, SeenKey, SimulatorText } from "../content.ts";
import { shouldNotify } from "../lib/shouldNotify.ts";

const SEEN: Record<SeenKey, number | null> = { open: 0, recent: 5, never: null };
const NOTIFIED: Record<NotifiedKey, number | null> = { never: null, recent: 10, old: 120 };

interface ChoiceProps<K extends string> {
  name: string;
  label: string;
  options: Record<K, string>;
  value: K;
  onChange: (key: K) => void;
}

function Choice<K extends string>({ name, label, options, value, onChange }: ChoiceProps<K>) {
  return (
    <fieldset>
      <legend className="mb-2 font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {(Object.entries(options) as [K, string][]).map(([key, text]) => (
          <label
            key={key}
            className="cursor-pointer border border-ink px-3 py-2 leading-tight has-checked:bg-ink has-checked:text-sheet has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-link"
          >
            <input type="radio" name={name} value={key} checked={value === key} onChange={() => onChange(key)} className="sr-only" />
            {text}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function NotifySimulator({ t }: { t: SimulatorText }) {
  const [seen, setSeen] = useState<SeenKey>("never");
  const [notified, setNotified] = useState<NotifiedKey>("recent");
  const { send, reason } = shouldNotify({ seenAgo: SEEN[seen], notifiedAgo: NOTIFIED[notified] });

  return (
    <div className="mt-6 max-w-[42rem] border-2 border-ink bg-sheet">
      <p className="border-b border-rule px-5 py-4 font-display text-lg font-semibold">{t.legend}</p>
      <div className="grid gap-5 px-5 py-5">
        <Choice name="seen" label={t.seen} options={t.seenOptions} value={seen} onChange={setSeen} />
        <Choice name="notified" label={t.notified} options={t.notifiedOptions} value={notified} onChange={setNotified} />
      </div>
      <div aria-live="polite" className="min-h-28 border-t-2 border-ink px-5 py-4">
        <p className={`font-display text-2xl font-bold ${send ? "text-ink" : "text-margin"}`}>{send ? t.yes : t.no}</p>
        <p>{t.reasons[reason]}</p>
      </div>
    </div>
  );
}
