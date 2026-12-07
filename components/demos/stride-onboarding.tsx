"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Fit, useInView } from "./fit";

type Lang = "en" | "fr" | "de";

const T: Record<
  Lang,
  {
    before: string;
    after: string;
    help: string;
    sofar: string;
    q1: string;
    ph1: string;
    q2: string;
    types: string[];
    q3: string;
    styles: string[];
    q4: string;
    upload: string;
    skip: string;
    next: string;
    dash: string;
    checklist: string;
    items: string[];
    missing: string;
    publish: string;
    locked: string;
    resume: string;
    oldTitle: string;
    oldFields: string[];
    oldChecklist: string;
    oldPublish: string;
    oldNote: string;
  }
> = {
  en: {
    before: "Before · sales-led",
    after: "After · self-serve",
    help: "Talk to a human",
    sofar: "Your site so far",
    q1: "What's your business called?",
    ph1: "Business name",
    q2: "What kind of business is it?",
    types: ["Restaurant", "Shop", "Salon", "Other"],
    q3: "Choose a style",
    styles: ["Classic", "Bold", "Minimal"],
    q4: "Add your logo",
    upload: "Upload a file",
    skip: "Skip for now, you can add it later",
    next: "Continue",
    dash: "Dashboard",
    checklist: "Before you go live",
    items: ["Name", "Type", "Style", "Logo", "Legal details"],
    missing: "Missing",
    publish: "Publish",
    locked: "Finish 2 items to publish",
    resume: "Leave any time. Resume from here.",
    oldTitle: "Set up your website",
    oldFields: [
      "Business name *",
      "Legal entity *",
      "VAT number *",
      "Logo file *",
      "Address *",
    ],
    oldChecklist: "Checklist · 0 / 12 complete",
    oldPublish: "Publish",
    oldNote: "goes live anyway",
  },
  fr: {
    before: "Avant · piloté par les ventes",
    after: "Après · en libre-service",
    help: "Parler à un humain",
    sofar: "Votre site jusqu'ici",
    q1: "Comment s'appelle votre entreprise ?",
    ph1: "Nom de l'entreprise",
    q2: "Quel type d'entreprise est-ce ?",
    types: ["Restaurant", "Boutique", "Salon", "Autre"],
    q3: "Choisissez un style",
    styles: ["Classique", "Audacieux", "Minimal"],
    q4: "Ajoutez votre logo",
    upload: "Téléverser un fichier",
    skip: "Passer pour l'instant, vous pourrez l'ajouter plus tard",
    next: "Continuer",
    dash: "Tableau de bord",
    checklist: "Avant la mise en ligne",
    items: ["Nom", "Type", "Style", "Logo", "Informations légales"],
    missing: "Manquant",
    publish: "Publier",
    locked: "Terminez 2 éléments pour publier",
    resume: "Partez quand vous voulez. Reprenez ici.",
    oldTitle: "Configurez votre site",
    oldFields: [
      "Nom de l'entreprise *",
      "Entité juridique *",
      "Numéro de TVA *",
      "Fichier du logo *",
      "Adresse *",
    ],
    oldChecklist: "Liste · 0 / 12 terminés",
    oldPublish: "Publier",
    oldNote: "mis en ligne quand même",
  },
  de: {
    before: "Vorher · vertriebsgeführt",
    after: "Nachher · Self-Service",
    help: "Mit einem Menschen sprechen",
    sofar: "Ihre Website bisher",
    q1: "Wie heißt Ihr Unternehmen?",
    ph1: "Firmenname",
    q2: "Welche Art von Unternehmen ist es?",
    types: ["Restaurant", "Geschäft", "Salon", "Andere"],
    q3: "Wählen Sie einen Stil",
    styles: ["Klassisch", "Kräftig", "Minimal"],
    q4: "Logo hinzufügen",
    upload: "Datei hochladen",
    skip: "Vorerst überspringen, Sie können es später hinzufügen",
    next: "Weiter",
    dash: "Übersicht",
    checklist: "Vor der Veröffentlichung",
    items: ["Name", "Art", "Stil", "Logo", "Rechtliche Angaben"],
    missing: "Fehlt",
    publish: "Veröffentlichen",
    locked: "Noch 2 Schritte bis zur Veröffentlichung",
    resume: "Jederzeit verlassen. Hier fortsetzen.",
    oldTitle: "Richten Sie Ihre Website ein",
    oldFields: [
      "Firmenname *",
      "Rechtsform *",
      "USt-IdNr. *",
      "Logodatei *",
      "Adresse *",
    ],
    oldChecklist: "Checkliste · 0 / 12 erledigt",
    oldPublish: "Veröffentlichen",
    oldNote: "geht trotzdem live",
  },
};

const NAME = "Café Lumière";
const STEP_MS = [2600, 2300, 2300, 2300, 4200];

function Check({ on }: { on: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border text-[8px] transition-colors duration-300",
        on ? "border-accent bg-accent text-paper" : "border-ink/25 text-transparent",
      )}
      aria-hidden="true"
    >
      ✓
    </span>
  );
}

function AfterPhone({
  t,
  step,
  typed,
  choice,
  style,
  onNext,
  onChoose,
  onStyle,
}: {
  t: (typeof T)["en"];
  step: number;
  typed: string;
  choice: number;
  style: number;
  onNext: () => void;
  onChoose: (i: number) => void;
  onStyle: (i: number) => void;
}) {
  const answered = [typed.length > 0 && step > 0, step > 1, step > 2];
  return (
    <div className="border-ink/15 text-ink relative flex h-[440px] w-[300px] flex-col overflow-hidden rounded-[26px] border bg-white shadow-[0_24px_60px_-30px_rgb(0_0_0_/_0.35)]">
      {/* top bar */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <span className="font-display text-[13px] font-semibold tracking-tight">
          stride
        </span>
        <span className="border-accent text-accent inline-flex items-center gap-1.5 rounded-full border px-2 py-[3px] font-mono text-[8px] tracking-[0.08em] uppercase">
          <span className="bg-accent h-1 w-1 rounded-full" />
          {t.help}
        </span>
      </div>

      {step < 4 ? (
        <>
          {/* summary so far */}
          <div
            className={cn(
              "border-ink/10 bg-paper/60 mx-4 mt-1 overflow-hidden rounded-lg border transition-[max-height,opacity] duration-500 ease-[var(--ease-out-expo)]",
              answered[0] ? "max-h-28 opacity-100" : "max-h-0 opacity-0",
            )}
          >
            <div className="text-ink/50 px-3 pt-2 pb-1 font-mono text-[8px] tracking-[0.1em] uppercase">
              {t.sofar}
            </div>
            <ul className="space-y-1 px-3 pb-2.5 text-[10.5px]">
              {answered[0] && (
                <li className="flex items-center gap-2">
                  <Check on /> {NAME}
                </li>
              )}
              {answered[1] && (
                <li className="flex items-center gap-2">
                  <Check on /> {t.types[choice]}
                </li>
              )}
              {answered[2] && (
                <li className="flex items-center gap-2">
                  <Check on /> {t.styles[style]}
                </li>
              )}
            </ul>
          </div>

          {/* one decision */}
          <div className="flex flex-1 flex-col justify-end px-4 pb-4">
            <div
              key={step}
              className="animate-[fade-up_0.5s_var(--ease-out-expo)_both]"
            >
              <div className="text-ink/45 font-mono text-[8px] tracking-[0.1em] uppercase">
                {step + 1} / 4
              </div>
              <h4 className="font-display mt-1.5 text-[19px] leading-[1.12] font-semibold tracking-tight text-balance">
                {[t.q1, t.q2, t.q3, t.q4][step]}
              </h4>
              <div className="mt-3.5 min-h-[96px]">
                {step === 0 && (
                  <div className="border-accent rounded-lg border bg-white px-3 py-2.5 text-[12px]">
                    {typed ? (
                      <span className="caret">{typed}</span>
                    ) : (
                      <span className="caret text-ink/35">{t.ph1}</span>
                    )}
                  </div>
                )}
                {step === 1 && (
                  <div className="flex flex-wrap gap-1.5">
                    {t.types.map((x, i) => (
                      <button
                        key={x}
                        type="button"
                        onClick={() => onChoose(i)}
                        className={cn(
                          "rounded-full border px-3 py-1.5 text-[11px] transition-colors duration-300",
                          choice === i
                            ? "border-accent bg-accent text-paper"
                            : "border-ink/20 bg-white",
                        )}
                      >
                        {x}
                      </button>
                    ))}
                  </div>
                )}
                {step === 2 && (
                  <div className="grid grid-cols-3 gap-2">
                    {t.styles.map((x, i) => (
                      <button
                        key={x}
                        type="button"
                        onClick={() => onStyle(i)}
                        className={cn(
                          "rounded-lg border p-2 text-left transition-colors duration-300",
                          style === i ? "border-accent" : "border-ink/15",
                        )}
                      >
                        <span
                          className={cn(
                            "block h-9 w-full rounded-sm",
                            i === 0 && "bg-[#d9c9a8]",
                            i === 1 && "bg-ink",
                            i === 2 && "bg-paper border-ink/15 border",
                          )}
                        />
                        <span className="mt-1.5 block text-[10px]">{x}</span>
                      </button>
                    ))}
                  </div>
                )}
                {step === 3 && (
                  <div>
                    <div className="border-ink/25 text-ink/60 flex h-14 items-center justify-center rounded-lg border border-dashed text-[11px]">
                      {t.upload}
                    </div>
                    <p className="text-accent mt-2 text-[10.5px] underline underline-offset-2">
                      {t.skip}
                    </p>
                  </div>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={onNext}
              className="bg-ink text-paper hover:bg-accent mt-3 w-full rounded-lg py-2.5 text-[12px] font-medium transition-colors"
            >
              {t.next} →
            </button>
          </div>
        </>
      ) : (
        <div className="flex flex-1 animate-[fade-up_0.5s_var(--ease-out-expo)_both] flex-col px-4 pb-4">
          <div className="text-ink/45 font-mono text-[8px] tracking-[0.1em] uppercase">
            {t.dash}
          </div>
          <h4 className="font-display mt-1 text-[19px] font-semibold tracking-tight">
            {NAME}
          </h4>
          <div className="border-ink/10 mt-3 rounded-lg border p-3">
            <div className="text-ink/50 font-mono text-[8px] tracking-[0.1em] uppercase">
              {t.checklist}
            </div>
            <ul className="mt-2 space-y-1.5 text-[11px]">
              {t.items.map((item, i) => {
                const done = i < 3;
                return (
                  <li key={item} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2">
                      <Check on={done} />
                      <span className={cn(!done && "text-ink/60")}>{item}</span>
                    </span>
                    {!done && (
                      <span className="text-redline font-mono text-[8px] tracking-[0.08em] uppercase">
                        {t.missing}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="text-ink/55 mt-2 text-[10px]">{t.resume}</p>
          <div className="mt-auto">
            <button
              type="button"
              disabled
              className="border-ink/15 bg-paper text-ink/45 flex w-full items-center justify-center gap-2 rounded-lg border py-2.5 text-[12px] font-medium"
            >
              <svg
                width="10"
                height="11"
                viewBox="0 0 10 11"
                fill="none"
                aria-hidden="true"
              >
                <rect x="1" y="5" width="8" height="5.5" rx="1" fill="currentColor" />
                <path
                  d="M3 5V3.5a2 2 0 0 1 4 0V5"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
              </svg>
              {t.publish}
            </button>
            <p className="text-redline mt-1.5 text-center font-mono text-[8.5px] tracking-[0.06em]">
              {t.locked}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function BeforePhone({ t }: { t: (typeof T)["en"] }) {
  return (
    <div className="border-ink/15 text-ink relative flex h-[440px] w-[300px] flex-col overflow-hidden rounded-[26px] border bg-white opacity-80">
      <div className="px-4 pt-4">
        <span className="font-display text-[13px] font-semibold tracking-tight">
          stride
        </span>
      </div>
      <div className="flex flex-1 flex-col px-4 pt-3 pb-4">
        <h4 className="font-display text-[17px] font-semibold tracking-tight">
          {t.oldTitle}
        </h4>
        <div className="mt-3 space-y-2">
          {t.oldFields.map((f) => (
            <div
              key={f}
              className="border-ink/15 text-ink/45 rounded-md border px-2.5 py-2 text-[10.5px]"
            >
              {f.replace(" *", "")}
              <span className="text-redline"> *</span>
            </div>
          ))}
        </div>
        <p className="text-ink/45 mt-2.5 font-mono text-[8.5px] tracking-[0.08em] uppercase">
          {t.oldChecklist}
        </p>
        <div className="relative mt-auto">
          <button
            type="button"
            className="bg-ink text-paper w-full rounded-lg py-2.5 text-[12px] font-medium"
          >
            {t.oldPublish}
          </button>
          <span className="bg-redline absolute -top-2.5 right-2 rounded-sm px-1.5 py-0.5 font-mono text-[7.5px] tracking-[0.08em] text-white uppercase">
            {t.oldNote}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Stride, rebuilt: the old form beside the new flow. One decision per screen,
 * a summary that grows as you answer, help that is always in reach, and a
 * publish gate at the only moment it matters. Autoplays while in view; every
 * control works by hand; the language switch shows why the components flex.
 */
export function StrideDemo({ mini = false }: { mini?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, "80px");
  const [lang, setLang] = useState<Lang>("en");
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  const [choice, setChoice] = useState(0);
  const [style, setStyle] = useState(1);
  const [pausedUntil, setPausedUntil] = useState(0);
  const t = T[lang];

  // Typing on step 0.
  useEffect(() => {
    if (step !== 0 || !inView) return;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(NAME.slice(0, i));
      if (i >= NAME.length) clearInterval(id);
    }, 70);
    return () => clearInterval(id);
  }, [step, inView]);

  // Autoplay.
  useEffect(() => {
    if (!inView) return;
    const wait = Math.max(STEP_MS[step], pausedUntil - Date.now());
    const id = setTimeout(() => {
      if (step === 4) setTyped("");
      setStep((s) => (s + 1) % 5);
    }, wait);
    return () => clearTimeout(id);
  }, [step, inView, pausedUntil]);

  const interact =
    <A extends unknown[]>(fn: (...args: A) => void) =>
    (...args: A) => {
      setPausedUntil(Date.now() + 7000);
      fn(...args);
    };

  const width = mini ? 600 : 760;
  const height = mini ? 500 : 520;

  return (
    <div ref={ref} className="w-full">
      <Fit width={width} height={height}>
        <div className="relative flex h-full w-full flex-col">
          <div className="flex items-center justify-between px-2 pb-4">
            {mini ? (
              <span className="text-ink/60 font-mono text-[10px] tracking-[0.12em] uppercase">
                One decision per screen
              </span>
            ) : (
              <div className="text-ink/60 flex gap-10 font-mono text-[10px] tracking-[0.12em] uppercase">
                <span className="w-[300px]">{t.before}</span>
                <span className="text-ink w-[300px]">{t.after}</span>
              </div>
            )}
            <div
              className="border-ink/15 flex gap-1 rounded-full border p-0.5"
              role="group"
              aria-label="Language"
            >
              {(["en", "fr", "de"] as Lang[]).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={interact(() => setLang(l))}
                  aria-pressed={lang === l}
                  className={cn(
                    "rounded-full px-2.5 py-1 font-mono text-[9px] tracking-[0.1em] uppercase transition-colors",
                    lang === l ? "bg-ink text-paper" : "text-ink/60 hover:text-ink",
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-start justify-center gap-10">
            {!mini && <BeforePhone t={t} />}
            <AfterPhone
              t={t}
              step={step}
              typed={typed}
              choice={choice}
              style={style}
              onNext={interact(() => {
                if (step === 4) setTyped("");
                setStep((s) => (s + 1) % 5);
              })}
              onChoose={interact((i: number) => setChoice(i))}
              onStyle={interact((i: number) => setStyle(i))}
            />
          </div>
        </div>
      </Fit>
    </div>
  );
}
