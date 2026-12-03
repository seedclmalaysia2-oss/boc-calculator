import Image from "next/image";
import bocLogo from "@/assets/boc-logo.jpg";
import { useT, type Lang } from "@/lib/i18n";
import { ThemeToggle } from "./ThemeToggle";

type LangControl = { lang: Lang; setLang: (lang: Lang) => void } | null;

/** In-header EN/VN/ID/JP language switcher. */
function LanguageSwitcher({
  lang,
  setLang,
}: {
  lang: Lang;
  setLang: (lang: Lang) => void;
}) {
  const opts: { code: Lang; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "vi", label: "VN" },
    { code: "id", label: "ID" },
    { code: "ja", label: "JP" },
  ];
  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex gap-0.5 rounded-full border border-white/25 bg-white/10 p-[3px]"
    >
      {opts.map((o) => (
        <button
          key={o.code}
          type="button"
          onClick={() => setLang(o.code)}
          aria-pressed={lang === o.code}
          className={`rounded-full px-2 py-1 font-mono text-[11px] font-semibold leading-none tracking-[0.04em] transition-colors ${
            lang === o.code
              ? "bg-white text-[#234780]"
              : "text-white/70 hover:text-white"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Header({
  dateLabel,
  langControl = null,
}: {
  dateLabel: string;
  langControl?: LangControl;
}) {
  const T = useT();
  return (
    <header className="relative flex flex-col gap-4 overflow-hidden rounded-2xl bg-[linear-gradient(115deg,#2a5193_0%,#234780_55%,#1b3866_100%)] px-5 py-5 text-white shadow-[0_12px_30px_-14px_rgba(31,61,112,0.55)] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 sm:py-6">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-28 top-1/2 hidden h-[360px] w-[360px] -translate-y-1/2 rounded-full sm:block"
        style={{
          background:
            "repeating-radial-gradient(circle at center, transparent 0 19px, rgba(255,255,255,0.07) 19px 20px)",
        }}
      />
      <div className="relative z-10 flex items-center gap-3.5 sm:gap-[18px]">
        <div className="flex-none rounded-[11px] bg-white px-2.5 py-1.5 shadow-[0_4px_14px_-4px_rgba(0,0,0,0.3)] sm:px-3 sm:py-2">
          <Image
            src={bocLogo}
            alt="Breath-O Correct"
            priority
            className="h-9 w-auto sm:h-[42px]"
          />
        </div>
        <div className="min-w-0">
          <h1 className="font-display text-base font-bold leading-tight tracking-[-0.015em] break-words sm:text-[22px]">
            <span className="print:hidden">{T.appTitle}</span>
            <span className="hidden print:inline">{T.printTitle}</span>
          </h1>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#b9c8e2] sm:text-[11.5px] sm:tracking-[0.17em]">
              {T.appSubtitle}
            </p>
            <span className="inline-flex items-center rounded-full border border-amber-200/50 bg-amber-200/15 px-2 py-[2px] font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-amber-100 sm:text-[10px]">
              {T.educationalBadge}
            </span>
          </div>
        </div>
      </div>
      <div className="relative z-10 flex items-center justify-between gap-3 border-t border-white/10 pt-3.5 sm:justify-end sm:gap-4 sm:border-t-0 sm:pt-0">
        <div className="text-left sm:text-right">
          <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9fb1d0]">
            {T.reportDate}
          </div>
          <div
            suppressHydrationWarning
            className="mt-0.5 min-h-[20px] font-mono text-[15px]"
          >
            {dateLabel}
          </div>
        </div>
        <div className="flex items-center gap-2 print:hidden">
          {langControl && (
            <LanguageSwitcher
              lang={langControl.lang}
              setLang={langControl.setLang}
            />
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
