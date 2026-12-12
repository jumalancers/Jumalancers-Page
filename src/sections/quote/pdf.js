/**
 * Cotización descargable. Se carga junto con jsPDF al abrir la vista previa.
 */
import { jsPDF } from "jspdf";
import { CURRENCY, money } from "../../money.js";
import { waLink } from "../../data/site.js";
import {
  CONTACT,
  HARD_CAP,
  emailCostText,
  multiplierLabel,
  planName,
  priceText,
  quoteAmount,
} from "./engine.js";

const COLOR = {
  ink: "#102c26",
  muted: "#3f6057",
  green: "#11654d",
  line: "#d6e2dc",
  mint: "#eaf6f0",
  paper: "#f5f8f6",
  white: "#ffffff",
};

export function buildPdf({ summary, estimate, breakdown, t, lang }) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pdf = (key) => t(`quote.pdf.${key}`);
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 42;
  const width = pageW - margin * 2;
  const bottom = pageH - 72;
  const locale = lang === "es" ? "es-MX" : "en-US";
  const currency = CURRENCY[lang] || "USD";
  const extraEmails = summary.extraEmails ?? 0;
  const custom = estimate.plan === "custom" || estimate.isOverCap;
  const total = `${priceText(estimate, t, lang, extraEmails)} ${currency}`;
  const scope = custom ? pdf("custom") : planName(estimate, t);

  let y = 0;
  const font = (size, color = COLOR.ink, weight = "normal") => {
    doc.setFont("helvetica", weight);
    doc.setFontSize(size);
    doc.setTextColor(color);
  };
  const rect = (x, top, w, height, color, radius = 0) => {
    doc.setFillColor(color);
    if (radius) doc.roundedRect(x, top, w, height, radius, radius, "F");
    else doc.rect(x, top, w, height, "F");
  };
  const line = (top) => {
    doc.setDrawColor(COLOR.line);
    doc.setLineWidth(0.6);
    doc.line(margin, top, pageW - margin, top);
  };
  const linesFor = (value, maxWidth, size, weight = "normal") => {
    font(size, COLOR.ink, weight);
    return doc.splitTextToSize(String(value), maxWidth);
  };

  const startPage = (first = false) => {
    rect(0, 0, pageW, 6, COLOR.green);
    if (first) {
      font(12, COLOR.green, "bold");
      doc.text(pdf("brand"), margin, 38);
      font(25, COLOR.ink, "bold");
      doc.text(pdf("title"), margin, 68);
      font(9, COLOR.muted);
      const date = new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(new Date());
      doc.text(`${pdf("generated")}: ${date}`, margin, 87);
      y = 103;
      return;
    }
    font(10, COLOR.green, "bold");
    doc.text(pdf("brand"), margin, 35);
    font(9, COLOR.muted);
    doc.text(pdf("title"), pageW - margin, 35, { align: "right" });
    line(45);
    y = 60;
  };

  const reserve = (height) => {
    if (y + height <= bottom) return;
    doc.addPage();
    startPage();
  };

  const heading = (title) => {
    font(12, COLOR.ink, "bold");
    doc.text(title, margin, y + 11);
    line(y + 18);
    y += 28;
  };

  startPage(true);

  // El total de referencia conserva el mismo rango y redondeo que la pantalla.
  const rate = 16;
  const formatTax = new Intl.NumberFormat(locale, { style: "currency", currency });
  const prices = estimate.priceMode === "range"
    ? [estimate.priceLow, estimate.priceHigh]
    : [estimate.priceMode === "over" ? HARD_CAP : estimate.priceLow];
  const split = prices.map((price) => {
    const gross = quoteAmount(price, lang, extraEmails) * 100;
    const net = Math.round(gross * 100 / (100 + rate));
    return { net, vat: gross - net };
  });
  const taxText = (key) => split.map((amount) => formatTax.format(amount[key] / 100)).join(" – ");
  const heroX = margin + 15;
  rect(margin, y, width, 100, COLOR.ink, 11);
  font(10, "#b9e3d1", "bold");
  doc.text(pdf(extraEmails ? "firstYearTotal" : "estimatedInvestment"), heroX, y + 19);
  font(27, COLOR.white, "bold");
  doc.text(total, heroX, y + 48);
  font(10, COLOR.white);
  doc.text(`${pdf("time")}: ${estimate.days[0]}–${estimate.days[1]} ${pdf("businessDays")}`, heroX, y + 69);
  doc.text(`${pdf("scope")}: ${scope}`, heroX, y + 85);
  y += 100;

  const taxNote = estimate.priceMode === "range"
    ? pdf("taxReference")
    : `${pdf("taxReference")} ${pdf("taxMinimumNote")}`;
  const taxNoteLines = linesFor(taxNote, width - 30, 8.5);
  const taxHeight = 47 + taxNoteLines.length * 11;
  rect(margin, y + 8, width, taxHeight, COLOR.mint, 9);
  const taxColumns = [
    [pdf("taxSubtotal"), taxText("net")],
    [pdf("taxAmount").replace("{rate}", rate), taxText("vat")],
  ];
  taxColumns.forEach(([label, amount], i) => {
    const x = heroX + i * (width / 2);
    font(9, COLOR.muted);
    doc.text(label, x, y + 25);
    font(12, COLOR.ink, "bold");
    doc.text(amount, x, y + 42);
  });
  font(8.5, COLOR.muted);
  doc.text(taxNoteLines, heroX, y + 55, { lineHeightFactor: 1.25 });
  y += taxHeight + 20;

  if (summary.scopeIsReference) {
    const reference = linesFor(t("quote.referenceScope"), width, 9);
    font(9, COLOR.muted);
    doc.text(reference, margin, y, { lineHeightFactor: 1.25 });
    y += reference.length * 12 + 5;
  }

  const emailLabel = pdf("emailsValue")
    .replace("{n}", String(summary.emails))
    .replace("{inc}", String(summary.includedEmails))
    .replace("{extra}", String(summary.extraEmails));

  const projectFacts = [
    [t("quote.steps.goal.short"), summary.goalLabel],
    [pdf("functionality"), summary.featuresLabel || pdf("infoOnly")],
    [pdf("pages"), `${summary.pagesLabel} · ${pdf("totalSections")}: ${summary.totalSections}`],
    [pdf("supportLevel"), summary.supportLabel],
    [pdf("sectionsPerPageAvg"), summary.sectionsLabel],
    [pdf("emails"), emailLabel],
    [t("quote.launchDate"), summary.launchDateLabel],
    [t("quote.currentSite"), summary.currentSite],
  ].filter(([, value]) => value);
  const gap = 18;
  const cell = (width - gap) / 2;
  const factCells = projectFacts.map(([label, value]) => ({
    label,
    lines: linesFor(value, cell, 10),
  }));

  reserve(70);
  heading(pdf("projectSummaryTitle"));
  for (let index = 0; index < factCells.length; index += 2) {
    const row = factCells.slice(index, index + 2);
    const height = 18 + Math.max(...row.map(({ lines }) => lines.length)) * 12;
    reserve(height);
    row.forEach(({ label, lines }, i) => {
      const x = margin + i * (cell + gap);
      font(8.5, COLOR.green, "bold");
      doc.text(label, x, y + 2);
      font(10);
      doc.text(lines, x, y + 16, { lineHeightFactor: 1.2 });
    });
    y += height;
  }
  y += 4;

  const pricing = [
    [`${pdf("baseScopeRef")} · ${scope}`, breakdown?.basePrice == null ? "" : money(breakdown.basePrice, lang)],
    [pdf("addons"), breakdown?.addonsPrice ? money(breakdown.addonsPrice, lang) : ""],
    [pdf(estimate.plan === "custom" ? "domainSsl" : "domainHosting"), pdf("included")],
    [pdf("corporateEmailsAnnual"), extraEmails ? `${emailCostText(extraEmails, lang)} ${currency}` : ""],
    [t("quote.investment"), extraEmails ? `${priceText(estimate, t, lang)} ${currency}` : ""],
  ].filter(([, value]) => value);
  const multipliers = breakdown?.multipliers ?? [];
  const pricingNotes = linesFor(
    [
      multipliers.length ? `${pdf("multipliersApplied")}: ${multipliers.map((entry) => multiplierLabel(entry, t)).join(", ")}` : "",
      pdf(estimate.plan === "custom" ? "noteCustom" : "noteDomainAndExtras"),
    ].filter(Boolean).join("\n"),
    width - 26, 8.5,
  );
  const pricingHeight = pricing.length * 18 + pricingNotes.length * 11 + 22;

  reserve(pricingHeight + 32);
  heading(pdf("breakdownTitle"));
  rect(margin, y - 3, width, pricingHeight, COLOR.paper, 9);
  let rowY = y + 12;
  pricing.forEach(([label, value]) => {
    font(9.5, COLOR.muted);
    doc.text(label, margin + 13, rowY);
    font(9.5, COLOR.ink, "bold");
    doc.text(value, pageW - margin - 13, rowY, { align: "right" });
    rowY += 18;
  });
  font(8.5, COLOR.muted);
  doc.text(pricingNotes, margin + 13, rowY - 2, { lineHeightFactor: 1.25 });
  y += pricingHeight + 11;

  const includes = pdf(`includes.${custom ? "custom" : estimate.plan}`)
    .map((item) => linesFor(item, width - 13, 9.5));
  const includesHeight = 28 + includes.reduce((height, lines) => height + lines.length * 12 + 3, 0);
  const nextStep = linesFor(pdf("whatsappInstruction"), width - 26, 9.5);
  const nextHeight = 29 + nextStep.length * 12;
  reserve(includesHeight + nextHeight + 8);
  heading(pdf("includesTitle"));
  for (const item of includes) {
    doc.setFillColor(COLOR.green);
    doc.circle(margin + 2, y - 2, 1.5, "F");
    font(9.5);
    doc.text(item, margin + 11, y, { lineHeightFactor: 1.25 });
    y += item.length * 12 + 3;
  }

  y += 7;
  rect(margin, y, width, nextHeight, COLOR.mint, 9);
  font(10, COLOR.green, "bold");
  doc.text(pdf("nextStepTitle"), margin + 13, y + 15);
  font(9.5);
  doc.text(nextStep, margin + 13, y + 28, { lineHeightFactor: 1.25 });
  doc.link(margin, y, width, nextHeight, { url: waLink() });

  const pageCount = doc.getNumberOfPages();
  const disclaimer = linesFor(pdf("disclaimer"), width, 8.5);
  for (let page = 1; page <= pageCount; page += 1) {
    doc.setPage(page);
    line(bottom + 12);
    font(8.5, COLOR.muted);
    doc.text(disclaimer, margin, bottom + 25, { lineHeightFactor: 1.25 });
    const footerY = bottom + 30 + disclaimer.length * 11;
    doc.text(`${CONTACT.phone}  ·  ${CONTACT.website}`, margin, footerY);
    doc.text(`${page} / ${pageCount}`, pageW - margin, footerY, { align: "right" });
  }

  return doc;
}
