import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  CalendarCheck,
  ChevronDown,
  Check,
  Clock,
  Compass,
  CreditCard,
  Download,
  ExternalLink,
  FileText,
  FolderCheck,
  Images,
  Languages,
  Layers3,
  LayoutDashboard,
  LoaderCircle,
  Mail,
  MessageCircle,
  Newspaper,
  PenLine,
  Plug,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { useLang } from "../i18n.jsx";
import Reveal from "../components/Reveal.jsx";
import { Button, Section, SectionHeader } from "../components/ui/index.jsx";
import { waLink } from "../data/site.js";
import { money, CURRENCY } from "../money.js";
import { track } from "../analytics.js";
import LaunchDate from "./quote/LaunchDate.jsx";
import { earliestLaunch } from "./quote/dates.js";
import {
  ADVANCED_SYSTEM_KEY,
  DEFAULT_ANSWERS,
  FEATURE_KEYS,
  PAGES_OPTIONS,
  SECTIONS_OPTIONS,
  SUPPORT_OPTIONS,
  buildSummary,
  computeQuote,
  emailCostText,
  featureI18nKey,
  multiplierLabel,
  planName,
  priceText,
} from "./quote/engine.js";

/**
 * Cotizador instantáneo (wizard de 3 pasos + estimación en vivo + PDF).
 * - Toda la lógica de precios/tiempos vive en ./quote/engine.js (pura).
 * - El PDF (jspdf) se carga con import() dinámico solo al pedirlo.
 */

const STEP_KEYS = ["goal", "functionality", "support", "projectInfo"];
const GOAL_OPTIONS = [
  { id: "contact", pagesId: "p1", icon: MessageCircle },
  { id: "showcase", pagesId: "p2_3", icon: Images },
  { id: "transactions", pagesId: "p1", icon: CreditCard },
  { id: "unsure", pagesId: "p1", icon: Compass },
];
const BASIC_FEATURES = ["contact", "booking", "payments", "multilanguage"];
const ADVANCED_FEATURES = FEATURE_KEYS.filter((key) => !BASIC_FEATURES.includes(key));

const FEATURE_ICONS = {
  contact: MessageCircle,
  blog: Newspaper,
  multilanguage: Languages,
  booking: CalendarCheck,
  payments: CreditCard,
  dashboard_simple: LayoutDashboard,
  [ADVANCED_SYSTEM_KEY]: Boxes,
  integrations: Plug,
};
const SUPPORT_ICONS = { ready: FolderCheck, guidance: Compass, full: PenLine };

const FOCUS_RING =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-50";

// Cargador perezoso del módulo de PDF (comparte la promesa entre clics)
let pdfModulePromise = null;
function loadPdfModule() {
  if (!pdfModulePromise) {
    pdfModulePromise = import("./quote/pdf.js").catch((err) => {
      pdfModulePromise = null;
      throw err;
    });
  }
  return pdfModulePromise;
}
const preloadPdf = () => {
  loadPdfModule().catch(() => {});
};

/* ------------------------------------------------------------------ */
/* Controles                                                           */
/* ------------------------------------------------------------------ */

/** Grupo de opciones exclusivas (role=radiogroup) con flechas de teclado. */
function RadioCards({ labelId, options, value, onChange, className = "", renderOption }) {
  const refs = useRef([]);
  const idx = Math.max(0, options.findIndex((o) => o.id === value));

  const onKeyDown = (e) => {
    const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const nextIdx = (idx + dir + options.length) % options.length;
    onChange(options[nextIdx].id);
    refs.current[nextIdx]?.focus();
  };

  return (
    <div role="radiogroup" aria-labelledby={labelId} onKeyDown={onKeyDown} className={className}>
      {options.map((o, i) => {
        const active = o.id === value;
        return (
          <button
            key={o.id}
            ref={(el) => (refs.current[i] = el)}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active || (value == null && i === 0) ? 0 : -1}
            onClick={() => onChange(o.id)}
            className={`group relative w-full rounded-2xl border text-left transition duration-200 active:scale-[0.99] ${FOCUS_RING} ${
              active
                ? "border-primary-400/70 bg-primary-500/[0.09] shadow-[0_0_0_1px] shadow-primary-400/40"
                : "border-white/8 bg-white/[0.025] hover:border-white/20 hover:bg-white/[0.05]"
            }`}
          >
            {renderOption(o, active)}
          </button>
        );
      })}
    </div>
  );
}

function RadioDot({ active }) {
  return (
    <span
      aria-hidden="true"
      className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition ${
        active ? "border-primary-400 bg-primary-400" : "border-white/25 group-hover:border-white/40"
      }`}
    >
      <Check
        className={`h-3 w-3 text-[hsl(167,60%,6%)] transition ${active ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
        strokeWidth={3.5}
      />
    </span>
  );
}

function IconBadge({ icon, active }) {
  const Icon = icon;
  return (
    <span
      aria-hidden="true"
      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition ${
        active
          ? "border-primary-400/40 bg-primary-400/15 text-primary-200"
          : "border-white/8 bg-white/[0.04] text-text-300 group-hover:text-text-500"
      }`}
    >
      <Icon className="h-[18px] w-[18px]" />
    </span>
  );
}

/** Tarjeta de opción tipo checkbox (input real, accesible). */
function FeatureCard({ id, icon, checked, onChange, label, note }) {
  return (
    <label
      htmlFor={id}
      className={`group relative flex min-h-24 cursor-pointer items-center gap-3.5 rounded-2xl border p-4 transition duration-200 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary-400 active:scale-[0.99] ${
        checked
          ? "border-primary-400/70 bg-primary-500/[0.09] shadow-[0_0_0_1px] shadow-primary-400/40"
          : "border-white/8 bg-white/[0.025] hover:border-white/20 hover:bg-white/[0.05]"
      }`}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <IconBadge icon={icon} active={checked} />
      <span className="min-w-0 flex-1">
        <span className={`block text-sm font-semibold ${checked ? "text-text-900" : "text-text-700"}`}>
          {label}
        </span>
        {note && <span className="mt-1 block text-[13px] leading-relaxed text-text-300 sm:text-xs">{note}</span>}
      </span>
      <span
        aria-hidden="true"
        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition ${
          checked ? "border-primary-400 bg-primary-400" : "border-white/25 group-hover:border-white/40"
        }`}
      >
        <Check
          className={`h-3 w-3 text-[hsl(167,60%,6%)] transition ${checked ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
          strokeWidth={3.5}
        />
      </span>
    </label>
  );
}

function Hint({ children }) {
  return <p className="mt-3 text-[13px] leading-relaxed text-text-300 sm:text-xs">{children}</p>;
}

/** Contenedor con transición suave al cambiar de paso. */
function StepPanel({ children }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div
      className={`transition duration-300 ease-out motion-reduce:transition-none ${
        shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      }`}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Modal de vista previa del PDF                                       */
/* ------------------------------------------------------------------ */

function PdfModal({ open, onClose, pdfUrl, error, onDownload, downloading, t }) {
  const closeRef = useRef(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      if (prevFocus && typeof prevFocus.focus === "function") prevFocus.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80]">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />
      <div className="pointer-events-none absolute inset-0 grid place-items-end p-0 sm:place-items-center sm:p-6">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descId}
          className="pointer-events-auto flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-bg-100 shadow-2xl sm:max-h-[88dvh] sm:rounded-3xl"
        >
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/8 px-5 py-4 sm:px-6">
            <div className="min-w-0">
              <h3 id={titleId} className="text-lg font-semibold text-text-900">
                {t("quote.pdfPreviewTitle")}
              </h3>
              <p id={descId} className="mt-0.5 text-sm text-text-500">
                {t("quote.pdfPreviewDesc")}
              </p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t("quote.close")}
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-text-900 transition hover:bg-white/10 ${FOCUS_RING}`}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-300">
                  {t("quote.preview")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {pdfUrl && (
                    <a
                      href={pdfUrl}
                      target="_blank"
                      rel="noopener"
                      className={`inline-flex h-10 items-center gap-2 rounded-full border border-white/12 px-4 text-sm font-medium text-text-700 transition hover:bg-white/5 ${FOCUS_RING}`}
                    >
                      {t("quote.openNewTab")}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={onDownload}
                    disabled={downloading}
                    className={`inline-flex h-10 items-center gap-2 rounded-full bg-primary-400 px-4 text-sm font-semibold text-[hsl(167,60%,6%)] transition hover:bg-primary-300 disabled:opacity-60 ${FOCUS_RING}`}
                  >
                    {t("quote.downloadPdf")}
                    <Download className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="h-[62dvh] bg-white/[0.02]">
                {pdfUrl ? (
                  <iframe title={t("quote.pdfPreviewTitle")} src={pdfUrl} className="h-full w-full" />
                ) : (
                  <div className="grid h-full w-full place-items-center" role="status">
                    <p className="inline-flex items-center gap-2 text-sm text-text-500">
                      {error ? (
                        t("quote.pdfError")
                      ) : (
                        <>
                          <LoaderCircle className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                          {t("quote.generating")}
                        </>
                      )}
                    </p>
                  </div>
                )}
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-text-300">{t("quote.tip")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sección                                                              */
/* ------------------------------------------------------------------ */

export default function InstantQuoteSection() {
  const { t, lang } = useLang();
  const uid = useId();

  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState(null);
  const [detailsAdjusted, setDetailsAdjusted] = useState(false);
  const [selectedLaunchDate, setLaunchDate] = useState("");
  const [currentSite, setCurrentSite] = useState("");
  const [featuresUnsure, setFeaturesUnsure] = useState(false);
  const [answers, setAnswers] = useState(DEFAULT_ANSWERS);
  const set = useCallback((patch) => setAnswers((a) => ({ ...a, ...patch })), []);
  const setFeature = (key, value) => {
    setFeaturesUnsure(false);
    setAnswers((a) => ({ ...a, features: { ...a.features, [key]: value } }));
  };
  const chooseGoal = (id) => {
    setGoal(id);
    if (!detailsAdjusted) set({ pagesId: GOAL_OPTIONS.find((option) => option.id === id).pagesId });
  };

  // Cálculo (lógica pura en ./quote/engine.js)
  const q = useMemo(() => computeQuote(answers), [answers]);
  const today = new Date();
  const earliestEstimatedDate = earliestLaunch(today, q.days[0]);
  const advanceDays = Math.min(5, Math.floor(q.days[0] / 4));
  const minimumLaunchDate = earliestLaunch(today, q.days[0] - advanceDays);
  const launchDate = selectedLaunchDate >= minimumLaunchDate ? selectedLaunchDate : "";
  const isEarlyLaunch = Boolean(launchDate && launchDate < earliestEstimatedDate);
  const launchDateLabel = isEarlyLaunch ? `${launchDate} · ${t("quote.calendar.earlyConfirmation")}` : launchDate;
  const summary = useMemo(() => buildSummary(answers, q, t), [answers, q, t]);
  const featuresLabel = featuresUnsure
    ? t("quote.unsureFeatures")
    : [
        answers.features.contact ? t("quote.features.contact.label") : "",
        q.selectedAddons.length ? summary.featuresLabel : "",
      ].filter(Boolean).join(", ") || summary.featuresLabel;
  const site = currentSite.trim();
  const goalLabel = goal ? t(`quote.goals.${goal}`) : "";
  const scopeIsReference = !detailsAdjusted && q.plan === "starter" && (!goal || goal === "unsure");
  const isCustom = q.isCustom;
  const plan = planName(q, t);
  const price = priceText(q, t, lang);
  const annualEmailPrice = emailCostText(q.extraEmails, lang);
  const firstYearPrice = q.extraEmails ? priceText(q, t, lang, q.extraEmails) : "";
  const displayedPrice = firstYearPrice || price;
  const displayedPriceLabel = t(q.extraEmails ? "quote.firstYearTotal" : "quote.investment");
  const cur = CURRENCY[lang];

  /* ---------- PDF (carga dinámica) ---------- */
  const [pdfOpen, setPdfOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [pdfError, setPdfError] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(null); // "preview" | "download" | null

  const makeDoc = async () => {
    const { buildPdf } = await loadPdfModule();
    return buildPdf({
      summary: { ...summary, featuresLabel, goalLabel, launchDateLabel, currentSite: site, scopeIsReference },
      estimate: {
        plan: q.plan,
        priceMode: q.priceMode,
        isOverCap: q.isOverCap,
        priceLow: q.priceLow,
        priceHigh: q.priceHigh,
        days: q.days,
      },
      breakdown: {
        basePrice: q.basePrice,
        addonsPrice: q.addonsPrice,
        multipliers: q.multipliers,
      },
      t,
      lang,
    });
  };

  const openPdfPreview = async () => {
    setPdfError(false);
    setPdfUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setPdfOpen(true);
    setPdfBusy("preview");
    try {
      const doc = await makeDoc();
      setPdfUrl(URL.createObjectURL(doc.output("blob")));
      track("quote_pdf", { action: "preview" });
    } catch {
      setPdfError(true);
    } finally {
      setPdfBusy(null);
    }
  };

  const downloadPdf = async () => {
    setPdfBusy("download");
    try {
      const doc = await makeDoc();
      doc.save("jumalancers-instant-quote.pdf");
      track("quote_pdf", { action: "download" });
    } catch {
      setPdfError(true);
    } finally {
      setPdfBusy(null);
    }
  };

  const closePdf = useCallback(() => setPdfOpen(false), []);

  useEffect(() => {
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [pdfUrl]);

  /* ---------- WhatsApp con el resumen ---------- */
  const waHref = waLink(
    [
      t("quote.whatsappMsg"),
      `• ${t(q.extraEmails ? "quote.firstYearTotal" : "quote.waInvestment")}: ${displayedPrice} ${cur}`,
      firstYearPrice ? `• ${t("quote.investment")}: ${price} ${cur}` : "",
      firstYearPrice ? `• ${t("quote.emailAnnual")}: ${annualEmailPrice} ${cur}` : "",
      `• ${t("quote.waTime")}: ${q.days[0]}–${q.days[1]} ${t("quote.businessDays")}`,
      `• ${t("quote.waScope")}: ${plan} · ${t("quote.pages")} ${summary.pagesLabel} · ${t("quote.totalSections")} ${summary.totalSections}`,
      goalLabel ? `• ${t("quote.steps.goal.short")}: ${goalLabel}` : "",
      `• ${t("quote.waFeatures")}: ${featuresLabel}`,
      scopeIsReference ? t("quote.referenceScope") : "",
      launchDate ? `• ${t("quote.launchDate")}: ${launchDateLabel}` : "",
      site ? `• ${t("quote.currentSite")}: ${site}` : "",
    ].filter(Boolean).join("\n"),
  );

  /* ---------- Navegación entre pasos ---------- */
  const headingRef = useRef(null);
  const userNav = useRef(false);
  const goStep = (i) => {
    userNav.current = true;
    setStep(Math.max(0, Math.min(STEP_KEYS.length - 1, i)));
  };
  useEffect(() => {
    if (!userNav.current) return;
    const h = headingRef.current;
    if (!h) return;
    h.focus({ preventScroll: true });
    // Si el título del paso quedó arriba del viewport (móvil), lo traemos a la vista
    const top = h.getBoundingClientRect().top;
    if (top < 90) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollBy({ top: top - 140, behavior: reduce ? "auto" : "smooth" });
    }
  }, [step]);

  /* ---------- Barra inferior móvil ---------- */
  const wrapRef = useRef(null);
  const panelRef = useRef(null);
  const [inQuote, setInQuote] = useState(false);
  const [panelVisible, setPanelVisible] = useState(false);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === wrapRef.current) setInQuote(e.isIntersecting);
        if (e.target === panelRef.current) setPanelVisible(e.isIntersecting);
      }
    }, { threshold: [0, 0.15] });
    if (wrapRef.current) io.observe(wrapRef.current);
    if (panelRef.current) io.observe(panelRef.current);
    return () => io.disconnect();
  }, []);
  const showBar = inQuote && !panelVisible;

  const scrollToPanel = () => {
    const panel = panelRef.current;
    panel?.focus({ preventScroll: true });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panel?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const stepKey = STEP_KEYS[step];
  const isLast = step === STEP_KEYS.length - 1;
  const fieldClass = `w-full min-w-0 rounded-xl border border-white/12 bg-bg-50 px-3 py-2.5 text-text-900 ${FOCUS_RING}`;
  const updateStructure = (key, value) => {
    setDetailsAdjusted(true);
    set({ [key]: value });
  };

  const renderFeatures = (keys) => keys.map((key) => (
    <FeatureCard
      key={key}
      id={`${uid}-f-${key}`}
      icon={FEATURE_ICONS[key]}
      checked={Boolean(answers.features[key])}
      onChange={(value) => setFeature(key, value)}
      label={t(`quote.features.${featureI18nKey(key)}.label`)}
      note={t(`quote.features.${featureI18nKey(key)}.note`)}
    />
  ));

  const renderStep = () => {
    if (stepKey === "goal") {
      return (
        <RadioCards
          labelId={`${uid}-step-title`}
          options={GOAL_OPTIONS}
          value={goal}
          onChange={chooseGoal}
          className="grid auto-rows-fr gap-3 sm:grid-cols-2"
          renderOption={(option, active) => (
            <span className="flex min-h-24 items-center gap-3 p-4 text-sm font-semibold text-text-900 sm:gap-4 sm:p-5">
              <IconBadge icon={option.icon} active={active} />
              <span className="flex-1">{t(`quote.goals.${option.id}`)}</span>
              <RadioDot active={active} />
            </span>
          )}
        />
      );
    }

    if (stepKey === "functionality") {
      return (
        <div>
          <div role="group" aria-labelledby={`${uid}-step-title`} className="grid gap-3 sm:grid-cols-2">
            {renderFeatures(BASIC_FEATURES)}
            <FeatureCard
              id={`${uid}-features-unsure`}
              icon={Compass}
              checked={featuresUnsure}
              onChange={(value) => {
                setFeaturesUnsure(value);
                if (value) set({ features: DEFAULT_ANSWERS.features });
              }}
              label={t("quote.unsureFeatures")}
            />
          </div>

          {isCustom && (
            <div
              role="status"
              className="mt-5 flex gap-3 rounded-2xl border border-primary-400/25 bg-primary-500/[0.07] p-4"
            >
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-text-900">{t("quote.customDetectedTitle")}</p>
                <p className="mt-1 text-sm leading-relaxed text-text-500">
                  {t("quote.customDetectedDesc_a")}{" "}
                  <span className="font-semibold text-text-900">{price}</span> {cur}.
                </p>
              </div>
            </div>
          )}
        </div>
      );
    }

    if (stepKey === "projectInfo") {
      return (
        <div className="grid items-start gap-4 sm:grid-cols-2">
          <LaunchDate id={`${uid}-launch`} value={launchDate} onChange={setLaunchDate}
            minimumDate={minimumLaunchDate} isEarly={isEarlyLaunch}
            invalidated={Boolean(selectedLaunchDate && !launchDate)} lang={lang} t={t} fieldClass={fieldClass} />
          <label className="grid min-w-0 gap-2 text-sm font-medium text-text-700">
            {t("quote.currentSite")}
            <input type="text" inputMode="url" autoComplete="url" placeholder="https://…" maxLength={200}
              value={currentSite} onChange={(event) => setCurrentSite(event.target.value)} className={fieldClass} />
          </label>
        </div>
      );
    }

    return (
      <div>
        <RadioCards
          labelId={`${uid}-step-title`}
          options={SUPPORT_OPTIONS.map((id) => ({ id }))}
          value={answers.support}
          onChange={(id) => set({ support: id })}
          className="grid gap-3"
          renderOption={(o, active) => (
            <span className="flex min-h-24 items-center gap-4 p-4 sm:p-5">
              <IconBadge icon={SUPPORT_ICONS[o.id]} active={active} />
              <span className="min-w-0 flex-1">
                <span className={`block text-sm font-semibold ${active ? "text-text-900" : "text-text-700"}`}>
                  {t(`quote.supportOptions.${o.id}`)}
                </span>
                <span className="mt-0.5 block text-[13px] leading-relaxed text-text-300 sm:text-xs">
                  {t(`quote.supportDesc.${o.id}`)}
                </span>
              </span>
              <RadioDot active={active} />
            </span>
          )}
        />
        <Hint>{t("quote.supportHint")}</Hint>
      </div>
    );
  };

  return (
    <>
    <Section id="quote" className="isolate overflow-x-clip">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-1/3 h-[420px] w-[420px] rounded-full glow-orb text-primary-500/10" />
      </div>

      <SectionHeader
        title={t("quote.title")}
        accent={t("quote.titleAccent")}
        desc={t("quote.desc")}
      />

      <div className="mt-5 flex justify-center">
        <Button href={waLink(t("quote.directWhatsAppMessage"))} target="_blank" rel="noopener" size="sm">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {t("quote.directWhatsApp")}
        </Button>
      </div>

      <div ref={wrapRef} className="mt-8 grid grid-cols-1 items-start gap-6 lg:mt-10 lg:grid-cols-12 lg:gap-8">
        {/* ---------------- Wizard ---------------- */}
        <Reveal className="min-w-0 lg:col-span-7">
          <div className="card overflow-hidden rounded-3xl!">
            {/* Stepper */}
            <nav aria-label={t("quote.stepsLabel")} className="border-b border-white/8 px-4 pb-4 pt-5 sm:px-6">
              <ol className="grid grid-cols-4">
                {STEP_KEYS.map((k, i) => {
                  const done = i < step;
                  const current = i === step;
                  return (
                    <li key={k} className="relative flex justify-center">
                      {i < STEP_KEYS.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute left-[calc(50%+20px)] right-[calc(-50%+20px)] top-3.5 h-px bg-white/10"
                        >
                          <span
                            className={`block h-px bg-primary-400/70 transition-all duration-500 motion-reduce:transition-none ${done ? "w-full" : "w-0"}`}
                          />
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => goStep(i)}
                        aria-current={current ? "step" : undefined}
                        aria-label={`${t("quote.goToStep")} ${i + 1}: ${t(`quote.steps.${k}.title`)}${done ? ` (${t("quote.completed")})` : ""}`}
                        className={`group flex min-h-11 min-w-11 max-w-full flex-col items-center gap-2 rounded-xl px-1 ${FOCUS_RING}`}
                      >
                        <span
                          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-semibold tabular-nums transition ${
                            current
                              ? "bg-primary-400 text-[hsl(167,60%,6%)] shadow-[0_0_0_4px] shadow-primary-400/15"
                              : done
                                ? "bg-primary-400/15 text-primary-200 group-hover:bg-primary-400/25"
                                : "border border-white/12 text-text-300 group-hover:border-white/25"
                          }`}
                        >
                          {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" /> : i + 1}
                        </span>
                        <span
                          className={`hidden max-w-full truncate text-[11px] font-medium sm:block ${
                            current ? "text-text-900" : done ? "text-text-500" : "text-text-300"
                          }`}
                        >
                          {t(`quote.steps.${k}.short`)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>

            {/* Contenido del paso */}
            <div className="px-4 py-6 sm:px-6 sm:py-7">
              <div className="mb-6">
                <p className="text-xs font-medium text-primary-300">
                  {t("quote.step")} {step + 1} {t("quote.of")} {STEP_KEYS.length}
                </p>
                <h3
                  id={`${uid}-step-title`}
                  ref={headingRef}
                  tabIndex={-1}
                  className="mt-1 font-display text-2xl font-semibold tracking-[-0.02em] text-text-900 focus:outline-none"
                >
                  {t(`quote.steps.${stepKey}.title`)}
                </h3>
                {(stepKey === "functionality" || stepKey === "projectInfo") && (
                  <p className="mt-1 text-sm text-text-500">{t(`quote.steps.${stepKey}.subtitle`)}</p>
                )}
              </div>

              <StepPanel key={step}>{renderStep()}</StepPanel>

              <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/8 pt-6">
                <button
                  type="button"
                  onClick={() => goStep(step - 1)}
                  disabled={step === 0}
                  className={`inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-text-700 transition hover:bg-white/5 hover:text-text-900 disabled:pointer-events-none disabled:opacity-35 ${FOCUS_RING}`}
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  {t("quote.back")}
                </button>

                {isLast ? (
                  <button
                    type="button"
                    onClick={scrollToPanel}
                    className={`group inline-flex h-11 items-center gap-2 rounded-full bg-primary-400 px-6 text-sm font-semibold text-[hsl(167,60%,6%)] shadow-[0_8px_30px_-8px] shadow-primary-400/50 transition hover:bg-primary-300 active:scale-[0.98] ${FOCUS_RING}`}
                  >
                    {t("quote.seeEstimate")}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => goStep(step + 1)}
                    className={`group inline-flex h-11 items-center gap-2 rounded-full bg-primary-400 px-6 text-sm font-semibold text-[hsl(167,60%,6%)] shadow-[0_8px_30px_-8px] shadow-primary-400/50 transition hover:bg-primary-300 active:scale-[0.98] ${FOCUS_RING}`}
                  >
                    {t("quote.next")}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <details className="group/details mt-5 rounded-2xl border border-white/10 bg-white/[0.025] open:border-primary-400/30">
                <summary className={`flex min-h-14 cursor-pointer list-none items-center gap-3 rounded-2xl px-4 text-sm font-semibold text-text-900 transition hover:bg-white/[0.05] [&::-webkit-details-marker]:hidden ${FOCUS_RING}`}>
                  <SlidersHorizontal className="h-4 w-4 text-primary-300" aria-hidden="true" />
                  <span className="flex-1">{t("quote.adjustDetails")}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-text-300 transition-transform group-open/details:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                </summary>
                <div className="space-y-4 border-t border-white/8 px-4 py-4">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <label className="grid gap-2 text-sm font-medium text-text-700">
                      {t("quote.pages")}
                      <span className="relative block">
                        <select className={`${fieldClass} appearance-none pr-9`} value={answers.pagesId} onChange={(event) => updateStructure("pagesId", event.target.value)}>
                          {PAGES_OPTIONS.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-300" aria-hidden="true" />
                      </span>
                    </label>
                    <label className="grid gap-2 text-sm font-medium text-text-700">
                      {t("quote.sectionsPerPage")}
                      <span className="relative block">
                        <select className={`${fieldClass} appearance-none pr-9`} value={answers.sectionsId} onChange={(event) => updateStructure("sectionsId", event.target.value)}>
                          {SECTIONS_OPTIONS.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-300" aria-hidden="true" />
                      </span>
                    </label>
                    <label className="grid gap-2 text-sm font-medium text-text-700">
                      {t("quote.q5")}
                      <input type="number" inputMode="numeric" min={0} className={fieldClass}
                        value={answers.emails} onChange={(event) => set({ emails: event.target.value })} />
                    </label>
                  </div>
                  {q.extraEmails > 0 && (
                    <p className="text-sm text-text-500">{t("quote.emailAnnual")}: <strong className="text-text-900">{annualEmailPrice} {cur}</strong></p>
                  )}
                  <details className="border-t border-white/8 pt-3">
                    <summary className={`cursor-pointer rounded text-sm font-medium text-text-700 ${FOCUS_RING}`}>
                      {t("quote.advancedFeatures")}
                    </summary>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {renderFeatures(ADVANCED_FEATURES)}
                    </div>
                  </details>
                </div>
              </details>
            </div>
          </div>
        </Reveal>

        {/* ---------------- Panel de estimación ---------------- */}
        <aside
          ref={panelRef}
          id="quote-estimate"
          tabIndex={-1}
          aria-label={t("quote.realtime")}
          className="min-w-0 scroll-mt-24 lg:sticky lg:top-28 lg:col-span-5"
        >
          <Reveal delay={100}>
            <div className="relative isolate overflow-hidden rounded-3xl bg-[linear-gradient(160deg,hsl(165_50%_62%/0.5),rgb(255_255_255/0.06)_45%,rgb(255_255_255/0.04))] p-px shadow-[0_30px_80px_-30px] shadow-primary-500/30">
              <div className="relative rounded-[calc(1.5rem-1px)] bg-[linear-gradient(180deg,hsl(167_45%_10%),hsl(167_47%_7%))]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-48 rounded-t-[inherit] bg-[radial-gradient(70%_100%_at_80%_0%,hsl(165_55%_50%/0.16),transparent)]"
                />

                <div className="relative border-b border-white/8 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary-300">
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-primary-400/50 motion-safe:animate-ping" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-400" />
                      </span>
                      {t("quote.realtime")}
                    </p>
                    <span className="inline-flex shrink-0 items-center whitespace-nowrap gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-text-700">
                      <Layers3 className="h-3.5 w-3.5 text-primary-300" aria-hidden="true" />
                      {plan}
                    </span>
                  </div>

                  <p className="mt-6 text-sm text-text-500">{displayedPriceLabel} ({cur})</p>
                  <p
                    key={`${q.priceLow}-${q.priceMode}`}
                    className="mt-1 font-display text-[2.5rem] font-semibold leading-none tracking-[-0.04em] text-text-900 tabular-nums motion-safe:animate-[quote-pop_.35s_ease-out] sm:text-5xl"
                  >
                    {displayedPrice}
                  </p>
                  <p className="mt-2 text-sm text-text-500">{t("quote.taxNote")}</p>
                  {firstYearPrice && (
                    <p className="mt-1 text-sm text-text-500">
                      {t("quote.firstYearEmailNote")} <strong className="text-text-900">{annualEmailPrice} {cur} {t("quote.perYear")}</strong>
                    </p>
                  )}
                  {scopeIsReference && <p className="mt-2 text-sm text-text-500">{t("quote.referenceScope")}</p>}
                  {lang === "es" && q.priceMode === "range" && (
                    <p className="mt-2 text-sm text-text-500 tabular-nums">
                      ≈ {priceText(q, t, "en", q.extraEmails)} USD
                    </p>
                  )}
                  <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-text-700">
                    <Clock className="h-4 w-4 text-primary-300" aria-hidden="true" />
                    <span className="tabular-nums">
                      {q.days[0]}–{q.days[1]}
                    </span>{" "}
                    {t("quote.businessDays")}
                  </p>

                  {(q.isOverCap || isCustom) && (
                    <div className="mt-5 rounded-2xl border border-primary-400/25 bg-primary-500/[0.08] p-4">
                      <p className="inline-flex items-center gap-2 text-sm font-semibold text-text-900">
                        <Sparkles className="h-4 w-4 text-primary-300" aria-hidden="true" />
                        {t("quote.customRecommendedTitle")}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-text-500">
                        {t("quote.customRecommendedDesc_a")}{" "}
                        <span className="font-semibold text-text-900">{price}</span> {cur}.{" "}
                        {t("quote.customRecommendedDesc_b")}
                      </p>
                    </div>
                  )}
                </div>

                <div className="relative space-y-5 p-5 sm:p-6">
                  <dl className="grid grid-cols-3 gap-2 text-center">
                    {[
                      [t("quote.pages"), summary.pagesLabel],
                      [t("quote.sectionsAvg"), summary.sectionsLabel],
                      [t("quote.totalSections"), summary.totalSections],
                    ].map(([k, v]) => (
                      <div key={k} className="rounded-xl border border-white/8 bg-white/[0.03] px-2 py-2.5">
                        <dt className="text-[11px] leading-tight text-text-300">{k}</dt>
                        <dd className="mt-1 font-semibold text-text-900 tabular-nums">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-300">
                      {t("quote.includedFactors")}
                    </p>
                    <dl className="mt-3 space-y-2 text-sm">
                      {q.extraEmails > 0 && (
                        <div className="flex items-center justify-between gap-3">
                          <dt className="text-text-500">{t("quote.investment")}</dt>
                          <dd className="text-right font-semibold text-text-900 tabular-nums">{price}</dd>
                        </div>
                      )}
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-text-500">
                          {t("quote.base")} ({plan})
                        </dt>
                        <dd className="font-semibold text-text-900 tabular-nums">{money(q.basePrice, lang)}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-text-500">{t("quote.addons")}</dt>
                        <dd className="font-semibold text-text-900 tabular-nums">{money(q.addonsPrice, lang)}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-text-500">
                          {t(isCustom ? "quote.domainSsl" : "quote.domainHosting")}
                        </dt>
                        <dd className="font-semibold text-primary-200">{t("quote.included")}</dd>
                      </div>
                    </dl>
                    {isCustom && <p className="mt-2 text-xs text-text-300">{t("quote.appHosting")}</p>}
                    {q.multipliers.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {q.multipliers.map((m) => (
                          <li
                            key={m.key}
                            className="rounded-full border border-primary-400/20 bg-primary-400/10 px-2.5 py-1 text-[11px] font-medium text-primary-200"
                          >
                            {multiplierLabel(m, t)}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-300">
                      {t("quote.infraSeparate")}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between gap-3 text-sm">
                      <span className="inline-flex items-center gap-2 text-text-500">
                        <Mail className="h-4 w-4 text-primary-300" aria-hidden="true" />
                        {t("quote.corporateEmails")}
                      </span>
                      <span className="shrink-0 whitespace-nowrap font-semibold text-text-900 tabular-nums">
                        {annualEmailPrice} <span className="font-normal text-text-300">{t("quote.perYear")}</span>
                      </span>
                    </div>
                    <p className="mt-1 pl-6 text-xs text-text-300 tabular-nums">
                      {q.includedEmails} {t("quote.emailsIncludedShort")} · {q.extraEmails} {t("quote.emailsExtraShort")}
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed text-text-300 sm:text-xs">{t("quote.emailsBilledSeparately")}</p>
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener"
                      className={`inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary-400 px-5 text-sm font-semibold text-[hsl(167,60%,6%)] transition hover:bg-primary-300 sm:col-span-2 ${FOCUS_RING}`}
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      {t("quote.whatsappCta")}
                    </a>
                    <button
                      type="button"
                      onClick={openPdfPreview}
                      onPointerEnter={preloadPdf}
                      onFocus={preloadPdf}
                      aria-busy={pdfBusy === "preview"}
                      className={`inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 text-sm font-semibold text-text-900 transition hover:bg-white/10 ${FOCUS_RING}`}
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      {t("quote.previewPdf")}
                    </button>
                    <button
                      type="button"
                      onClick={downloadPdf}
                      onPointerEnter={preloadPdf}
                      onFocus={preloadPdf}
                      disabled={pdfBusy === "download"}
                      aria-busy={pdfBusy === "download"}
                      className={`inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 text-sm font-semibold text-text-900 transition hover:bg-white/10 disabled:opacity-60 active:scale-[0.98] ${FOCUS_RING}`}
                    >
                      {pdfBusy === "download" ? (
                        <LoaderCircle className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                      ) : (
                        <Download className="h-4 w-4" aria-hidden="true" />
                      )}
                      {pdfBusy === "download" ? t("quote.loadingPdf") : t("quote.downloadPdf")}
                    </button>
                  </div>
                  {pdfError && !pdfOpen && (
                    <p role="alert" className="text-xs text-error-500">
                      {t("quote.pdfError")}
                    </p>
                  )}

                  <div className="space-y-1.5 border-t border-white/8 pt-4 text-[13px] leading-relaxed text-text-300 sm:text-xs">
                    <p className="text-text-500">{t("quote.estimateNote")}</p>
                    <p>{t("quote.disclaimer")}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </aside>
      </div>

      {/* Anuncio para lectores de pantalla */}
      <p className="sr-only" aria-live="polite">
        {displayedPriceLabel}: {displayedPrice} {cur}, {q.days[0]}–{q.days[1]} {t("quote.businessDays")}
      </p>

    </Section>

      {/* Barra inferior fija (móvil) con el total. Fuera de <Section> para
          no quedar atrapada en su contexto de apilamiento (isolate). */}
      <div
        aria-hidden={!showBar}
        inert={!showBar ? true : undefined}
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-bg-50/90 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl transition duration-300 motion-reduce:transition-none lg:hidden ${
          showBar ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs text-text-300">
              {displayedPriceLabel} · {q.days[0]}–{q.days[1]} {t("quote.businessDays")}
            </p>
            <p className="truncate font-display text-xl font-semibold tracking-[-0.03em] text-text-900 tabular-nums">
              {displayedPrice}
            </p>
          </div>
          <button
            type="button"
            onClick={scrollToPanel}
            className={`inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-primary-400 px-4 text-sm font-semibold text-[hsl(167,60%,6%)] transition hover:bg-primary-300 ${FOCUS_RING}`}
          >
            {t("quote.seeDetails")}
            <ArrowRight className="h-4 w-4 rotate-90" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Keyframe local para el "pop" del precio */}
      <style>{`@keyframes quote-pop{from{opacity:.4;transform:translateY(4px)}to{opacity:1;transform:none}}`}</style>

      <PdfModal
        open={pdfOpen}
        onClose={closePdf}
        pdfUrl={pdfUrl}
        error={pdfError}
        onDownload={downloadPdf}
        downloading={pdfBusy === "download"}
        t={t}
      />
    </>
  );
}
