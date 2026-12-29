import { useEffect, useState } from "react";
import type { ContactText, Lang } from "../content.ts";

const ZONE = "America/Argentina/Buenos_Aires";
const MY_OFFSET = -180; // UTC-3, en minutos. Argentina no cambia la hora.

export default function LocalTime({ t, lang }: { t: ContactText; lang: Lang }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);

  const time = now.toLocaleTimeString(lang === "es" ? "es-AR" : "en-US", {
    timeZone: ZONE, hour: "numeric", minute: "2-digit", hourCycle: lang === "es" ? "h23" : "h12",
  });
  const diff = (-now.getTimezoneOffset() - MY_OFFSET) / 60;
  const abs = Math.abs(diff);
  const amount = `${abs.toLocaleString(lang)} ${abs === 1 ? t.hour : t.hours}`;
  const text = diff === 0 ? t.diff.same : diff > 0 ? t.diff.ahead(amount) : t.diff.behind(amount);

  return <p>{t.time(time)} {text}</p>;
}
