import { useEffect, useState } from "react";
import { content, contact, type CaseText, type Lang } from "./content.ts";
import Entry from "./components/Entry.tsx";
import ExampleLedger from "./components/ExampleLedger.tsx";
import NotifySimulator from "./components/NotifySimulator.tsx";
import LocalTime from "./components/LocalTime.tsx";
import mueblesImg from "./assets/muebles-producto.webp";

const isLang = (value: string | null): value is Lang => value === "en" || value === "es";

// Orden: ?lang= en la dirección, lo que eligió antes, el idioma del navegador.
function initialLang(): Lang {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (isLang(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem("lang");
    if (isLang(saved)) return saved;
  } catch { /* sin almacenamiento: se sigue con el navegador */ }
  return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
}

function Paragraphs({ items }: { items: string[] }) {
  return items.map((p) => <p key={p} className="mt-3 max-w-[42rem]">{p}</p>);
}

function CaseHeader({ t }: { t: CaseText }) {
  return (
    <Entry margin={<><p>{t.period}</p><p>{t.role}</p></>}>
      <h2 className="text-4xl font-bold sm:text-5xl">{t.name}</h2>
      <p className="mt-4 max-w-[38rem] text-xl leading-relaxed">{t.summary}</p>
      <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
        {t.links.map(([text, href]) => <a key={href} className="link" href={href}>{text}</a>)}
      </p>
    </Entry>
  );
}

function Stack({ label, items }: { label: string; items: string }) {
  return (
    <Entry margin={label} className="mt-12">
      <p className="max-w-[42rem]">{items}</p>
    </Entry>
  );
}

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const t = content[lang];
  const { arbitrack: a, muebles: m, contactSection: c } = t;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const changeLang = (next: Lang) => {
    setLang(next);
    try { localStorage.setItem("lang", next); } catch { /* no pasa nada si no se puede guardar */ }
  };

  return (
    <div className="ledger">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-8 focus:top-2 focus:z-10 focus:bg-sheet focus:p-3">{t.skip}</a>

      <header>
        <Entry margin={null} className="pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <p className="font-display text-lg font-semibold">Valentín Herrera De la Rúa</p>
            <nav className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
              <a className="link" href="#work">{t.nav.work}</a>
              <a className="link" href="#contact">{t.nav.contact}</a>
              <button type="button" lang={lang === "en" ? "es" : "en"} className="link cursor-pointer" onClick={() => changeLang(lang === "en" ? "es" : "en")}>
                {lang === "en" ? "Español" : "English"}
              </button>
            </nav>
          </div>
        </Entry>
      </header>

      <main id="content">
        <Entry margin={<ul className="space-y-1 ledger:pt-3">{t.hero.facts.map((f) => <li key={f}>{f}</li>)}</ul>} className="pb-20 pt-16 ledger:pb-28 ledger:pt-24">
          <h1 className="max-w-[16ch] text-[clamp(2.5rem,6.5vw,4.75rem)] font-extrabold leading-[1.05] tracking-[-0.02em]">{t.hero.title}</h1>
          <p className="mt-7 max-w-[38rem] text-xl leading-relaxed">{t.hero.intro}</p>
          <p className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={`mailto:${contact.email}`} className="bg-ink px-6 py-3 font-semibold text-sheet hover:bg-link">{t.hero.email}</a>
            <a href={t.cvFile} className="link">{t.hero.cv}</a>
          </p>
        </Entry>

        <article id="work" className="border-t border-rule py-16 ledger:py-24">
          <CaseHeader t={a} />
          <Entry margin={null}><ExampleLedger t={a.ledger} /></Entry>
          <Entry margin={null} className="mt-12">
            <h3 className="text-2xl font-bold">{a.builtTitle}</h3>
            <ul className="mt-4 max-w-[42rem] list-disc space-y-3 pl-5 marker:text-margin">
              {a.built.map((b) => <li key={b}>{b}</li>)}
            </ul>
            <p className="mt-4 max-w-[42rem]">{a.note}</p>
          </Entry>
          <Entry margin={null} className="mt-12">
            <h3 className="max-w-[30ch] text-2xl font-bold">{a.hardTitle}</h3>
            <Paragraphs items={a.hard} />
          </Entry>
          <Stack label={t.stackLabel} items={a.stack} />
        </article>

        <article className="border-t border-rule py-16 ledger:py-24">
          <CaseHeader t={m} />
          <Entry margin={null} className="mt-8">
            <figure>
              <img src={mueblesImg} alt={m.imageAlt} width="1264" height="700" loading="lazy" className="h-auto w-full border border-rule" />
              <figcaption className="mt-3 max-w-[42rem] text-soft">{m.caption}</figcaption>
            </figure>
          </Entry>
          <Entry margin={null} className="mt-12">
            <h3 className="max-w-[34ch] text-2xl font-bold">{m.hardTitle}</h3>
            <Paragraphs items={m.hard} />
            <NotifySimulator t={m.sim} />
          </Entry>
          <Entry margin={null} className="mt-12">
            <h3 className="text-2xl font-bold">{m.moreTitle}</h3>
            <dl className="mt-4 max-w-[42rem] space-y-5">
              {m.more.map(([title, text]) => (
                <div key={title}>
                  <dt className="font-semibold">{title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </Entry>
          <Stack label={t.stackLabel} items={m.stack} />
        </article>

        <section id="contact" className="border-t border-rule py-16 ledger:py-24">
          <Entry margin={<LocalTime t={c} lang={lang} />}>
            <h2 className="text-4xl font-bold sm:text-5xl">{c.title}</h2>
            <p className="mt-4 max-w-[38rem] text-xl leading-relaxed">{c.text}</p>
            <p className="mt-6 text-xl"><a className="link break-words font-semibold" href={`mailto:${contact.email}`}>{contact.email}</a></p>
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              <a className="link" href={contact.linkedin}>LinkedIn</a>
              <a className="link" href={contact.github}>GitHub</a>
              <a className="link" href={t.cvFile}>{t.hero.cv}</a>
            </p>
          </Entry>
        </section>
      </main>
    </div>
  );
}
