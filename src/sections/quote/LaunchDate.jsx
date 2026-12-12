import { useRef, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

import { dateKey } from "./dates.js";

export default function LaunchDate({ id, value, onChange, minimumDate, isEarly, invalidated, lang, t, fieldClass }) {
  const [calendarMonth, setMonth] = useState(null);
  const [open, setOpen] = useState(false);
  const minimum = new Date(`${minimumDate}T12:00:00`);
  const firstMonth = new Date(minimum.getFullYear(), minimum.getMonth(), 1);
  const month = calendarMonth && calendarMonth >= firstMonth ? calendarMonth : firstMonth;
  const trigger = useRef(null);
  const locale = lang === "es" ? "es-MX" : "en-US";
  const monthLabel = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });
  const longDate = new Intl.DateTimeFormat(locale, { dateStyle: "long" });
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "short" });
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const blankDays = (new Date(year, monthIndex, 1).getDay() + 6) % 7;
  const dayCount = new Date(year, monthIndex + 1, 0).getDate();
  const previousAllowed = new Date(year, monthIndex, 1) > firstMonth;
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  const select = (key) => {
    onChange(key);
    close();
  };

  return (
    <div className="min-w-0" onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        event.stopPropagation();
        close();
      }
    }}>
      <span id={id} className="mb-2 block text-sm font-medium text-text-700">{t("quote.launchDate")}</span>
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-calendar`}
        aria-labelledby={`${id} ${id}-value`}
        onClick={() => {
          if (!open) {
            const selected = value ? new Date(`${value}T12:00:00`) : minimum;
            setMonth(new Date(selected.getFullYear(), selected.getMonth(), 1));
          }
          setOpen(!open);
        }}
        className={`${fieldClass} flex min-h-11 items-center justify-between gap-2 text-left text-sm`}
      >
        <span id={`${id}-value`} className={value ? "" : "text-text-500"}>
          {value ? longDate.format(new Date(`${value}T12:00:00`)) : t("quote.calendar.choose")}
        </span>
        <CalendarDays className="h-4 w-4 shrink-0 text-primary-300" aria-hidden="true" />
      </button>
      {open && (
        <div id={`${id}-calendar`} className="mt-2 rounded-2xl border border-primary-400/25 bg-bg-50 p-3">
          <div className="mb-2 flex items-center justify-between gap-1">
            <button type="button" disabled={!previousAllowed} aria-label={t("quote.calendar.previous")}
              onClick={() => setMonth(new Date(year, monthIndex - 1, 1))}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-text-700 hover:bg-primary-400/10 disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-primary-400">
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <p aria-live="polite" className="text-center text-sm font-semibold capitalize text-text-900">{monthLabel.format(month)}</p>
            <button type="button" aria-label={t("quote.calendar.next")}
              onClick={() => setMonth(new Date(year, monthIndex + 1, 1))}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-text-700 hover:bg-primary-400/10 focus-visible:outline-2 focus-visible:outline-primary-400">
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-0.5 text-center">
            {Array.from({ length: 7 }, (_, i) => (
              <span key={i} className="py-1 text-[11px] text-text-500">{weekday.format(new Date(2024, 0, i + 1))}</span>
            ))}
            {Array.from({ length: blankDays }, (_, i) => <span key={`blank-${i}`} aria-hidden="true" />)}
            {Array.from({ length: dayCount }, (_, i) => {
              const date = new Date(year, monthIndex, i + 1);
              const key = dateKey(date);
              return (
                <button key={key} type="button" disabled={key < minimumDate} aria-label={longDate.format(date)}
                  aria-pressed={key === value} onClick={() => select(key)}
                  className="min-h-9 rounded-lg text-sm text-text-900 hover:bg-primary-400/10 focus-visible:outline-2 focus-visible:outline-primary-400 disabled:text-text-500 disabled:opacity-45 aria-pressed:bg-primary-400 aria-pressed:font-semibold aria-pressed:text-[hsl(167,60%,6%)]">
                  {i + 1}
                </button>
              );
            })}
          </div>
          {value && (
            <button type="button" onClick={() => select("")}
              className="mt-2 min-h-9 rounded-lg px-2 text-xs font-medium text-primary-300 hover:bg-primary-400/10 focus-visible:outline-2 focus-visible:outline-primary-400">
              {t("quote.calendar.clear")}
            </button>
          )}
        </div>
      )}
      <p className="mt-2 text-xs leading-relaxed text-text-500">
        {t("quote.calendar.earliest").replace("{date}", longDate.format(minimum))}
      </p>
      {isEarly && (
        <p role="status" className="mt-2 text-xs leading-relaxed text-primary-200">
          {t("quote.calendar.earlyRequest")}
        </p>
      )}
      {invalidated && (
        <p role="status" className="mt-2 text-xs leading-relaxed text-text-500">
          {t("quote.calendar.tooSoon")}
        </p>
      )}
    </div>
  );
}
