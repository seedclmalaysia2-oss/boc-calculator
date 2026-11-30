import { useState } from "react";
import type { CalcResult, Eye, EyeInput, Unit } from "@/lib/types";
import {
  DIAMETERS,
  eccentricityCategory,
  recommendedDiameter,
} from "@/lib/constants";
import { fmt } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { Panel } from "./Panel";
import { EyeColumnHeader, FieldRow, InputCell, SelectCell } from "./fields";

function UnitToggle({
  unit,
  onUnit,
  disabled = false,
}: {
  unit: Unit;
  onUnit: (u: Unit) => void;
  disabled?: boolean;
}) {
  const T = useT();
  const opt = (u: Unit, label: string) => (
    <button
      type="button"
      onClick={() => onUnit(u)}
      disabled={disabled}
      aria-pressed={unit === u}
      className={`rounded-[5px] px-3 py-[5px] font-mono text-[11px] tracking-[0.03em] transition-colors disabled:cursor-not-allowed ${
        unit === u
          ? "bg-brand font-semibold text-white"
          : "text-ink3 hover:text-ink2"
      }`}
    >
      {label}
    </button>
  );
  return (
    <div className="ml-auto inline-flex gap-0.5 rounded-lg border border-hairline bg-surface p-[3px]">
      {opt("mm", "mm")}
      {opt("d", T.unitDioptre)}
    </div>
  );
}

/** Average-K reference value — shown once both meridians are entered. */
function avgKValue(eye: EyeInput, mm: number, d: number, unit: Unit): string {
  if (eye.flatK.trim() === "" && eye.steepK.trim() === "") return "—";
  return fmt(unit === "mm" ? mm : d);
}

/** Flat-K reference value — shown once the flat meridian is entered. */
function flatKValue(eye: EyeInput, mm: number, d: number, unit: Unit): string {
  if (eye.flatK.trim() === "") return "—";
  return fmt(unit === "mm" ? mm : d);
}

/**
 * True when an entered K value is physically impossible for the selected
 * unit. A corneal radius sits near 7–9 mm and corneal power near 38–48 D —
 * ranges that never overlap — so a value on the wrong side of 15 means the
 * unit toggle is set to the wrong unit.
 */
function looksLikeWrongUnit(eye: EyeInput, unit: Unit): boolean {
  const vals = [eye.flatK, eye.steepK]
    .map((v) => parseFloat(v))
    .filter((n) => Number.isFinite(n) && n > 0);
  if (vals.length === 0) return false;
  return unit === "mm" ? vals.some((n) => n > 15) : vals.some((n) => n < 15);
}

/** One row of the fitting-curve basis card: a K value and the lenses it drives. */
function BasisRow({
  kLabel,
  lenses,
  re,
  le,
}: {
  kLabel: string;
  lenses: string;
  re: string;
  le: string;
}) {
  return (
    <div className="grid grid-cols-[104px_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2.5 px-3 py-2 sm:grid-cols-[116px_minmax(0,1fr)_minmax(0,1fr)]">
      <div className="leading-tight">
        <div className="text-[12.5px] font-bold text-ink">{kLabel}</div>
        <div className="mt-[3px] text-[9px] font-semibold uppercase tracking-[0.07em] text-ink3">
          {lenses}
        </div>
      </div>
      <span className="text-center font-mono text-[15px] font-semibold text-brand">
        {re}
      </span>
      <span className="text-center font-mono text-[15px] font-semibold text-brand">
        {le}
      </span>
    </div>
  );
}

export function KeratometryPanel({
  re,
  le,
  unit,
  result,
  locked,
  simple,
  onField,
  onHvid,
  onEccentricity,
  onUnit,
  onAdoptUnit,
}: {
  re: EyeInput;
  le: EyeInput;
  unit: Unit;
  result: CalcResult;
  locked: boolean;
  simple: boolean;
  onField: (eye: Eye, field: keyof EyeInput, value: string) => void;
  onHvid: (eye: Eye, value: string) => void;
  onEccentricity: (eye: Eye, value: string) => void;
  onUnit: (u: Unit) => void;
  onAdoptUnit: (u: Unit) => void;
}) {
  const T = useT();
  const eyes: { key: Eye; data: EyeInput }[] = [
    { key: "re", data: re },
    { key: "le", data: le },
  ];
  const invalidEye = (key: Eye) => !result[key].valid;
  const sideLabel = (key: Eye) => (key === "re" ? T.rightEye : T.leftEye);

  const kCell = (key: Eye, field: "flatK" | "steepK", label: string) => (
    <InputCell
      ariaLabel={`${label} ${sideLabel(key)}`}
      value={eyes.find((e) => e.key === key)!.data[field]}
      tone={invalidEye(key) ? "invalid" : "default"}
      disabled={locked}
      onChange={(v) => onField(key, field, v)}
    />
  );

  const axisCell = (key: Eye, field: "flatAxis" | "steepAxis", label: string) => (
    <InputCell
      ariaLabel={`${label} ${sideLabel(key)}`}
      inputMode="numeric"
      value={eyes.find((e) => e.key === key)!.data[field]}
      disabled={locked}
      onChange={(v) => onField(key, field, v)}
    />
  );

  const hvidCell = (key: Eye) => (
    <InputCell
      ariaLabel={`${T.hvid} ${sideLabel(key)}`}
      inputMode="decimal"
      placeholder="mm"
      value={eyes.find((e) => e.key === key)!.data.hvid}
      disabled={locked}
      onChange={(v) => onHvid(key, v)}
    />
  );

  /** Eccentricity (e-value) input + a brand-tinted chip showing the
   *  bucket (High/Normal/Low) that drives the FC ±0.50 shift. */
  const eccentricityCell = (key: Eye) => {
    const data = eyes.find((e) => e.key === key)!.data;
    const cat = eccentricityCategory(data.eccentricity);
    const catLabel = cat === "high" ? T.eHigh : cat === "normal" ? T.eNormal : null;
    const tone =
      cat === "high" ? "bg-no-soft text-no" : "bg-ok-soft text-ok";
    return (
      <div>
        <InputCell
          ariaLabel={`${T.eccentricity} ${sideLabel(key)}`}
          inputMode="decimal"
          placeholder="e-value"
          value={data.eccentricity}
          disabled={locked}
          onChange={(v) => onEccentricity(key, v)}
        />
        {catLabel && (
          <div
            className={`mt-1.5 inline-flex w-full items-center justify-center gap-1 rounded-md px-2 py-[3px] text-[10px] font-bold uppercase tracking-[0.05em] ${tone}`}
          >
            <span aria-hidden className="h-1 w-1 rounded-full bg-current" />
            {catLabel}
          </div>
        )}
      </div>
    );
  };

  /** Closest-diameter dropdown + a gold chip that surfaces the HVID rule
   *  that picked the default — only when an HVID is entered. Eccentricity
   *  no longer affects the diameter (FC offset only). */
  const diameterCell = (key: Eye) => {
    const data = eyes.find((e) => e.key === key)!.data;
    const rec = recommendedDiameter(data.hvid);
    return (
      <div>
        <SelectCell
          ariaLabel={`${T.closestDiameter} ${sideLabel(key)}`}
          value={data.diameter}
          options={DIAMETERS}
          disabled={locked}
          onChange={(v) => onField(key, "diameter", v)}
        />
        {rec && (
          <div className="mt-1.5 inline-flex w-full items-center justify-center gap-1 rounded-md bg-gold-soft px-2 py-[3px] text-[10px] font-bold uppercase tracking-[0.05em] text-gold">
            <span aria-hidden className="h-1 w-1 rounded-full bg-gold" />
            {T.recommendedDiameterLabel(rec.label)}
          </div>
        )}
      </div>
    );
  };

  // Axes and eccentricity are optional — collapsed by default, auto-expanded
  // when any of those fields already carry a value.
  const hasOptionalData = [re, le].some(
    (e) =>
      e.flatAxis.trim() !== "" ||
      e.steepAxis.trim() !== "" ||
      e.eccentricity.trim() !== "",
  );
  const [showOptional, setShowOptional] = useState(hasOptionalData);
  const optionalOpen = showOptional || hasOptionalData;

  const unitMismatch =
    looksLikeWrongUnit(re, unit) || looksLikeWrongUnit(le, unit);
  const otherUnit: Unit = unit === "mm" ? "d" : "mm";
  const otherUnitLabel = unit === "mm" ? T.unitDioptre : "mm";
  const currentUnitLabel = unit === "mm" ? "mm" : T.unitDioptre;
  const invalidEyes =
    !result.re.valid && !result.le.valid
      ? T.bothEyes
      : !result.re.valid
        ? T.rightEye
        : T.leftEye;

  return (
    <Panel
      step={1}
      title={T.keratometryTitle}
      headerRight={<UnitToggle unit={unit} onUnit={onUnit} disabled={locked} />}
    >
      <EyeColumnHeader />

      <FieldRow
        label={T.flatK}
        re={kCell("re", "flatK", T.flatK)}
        le={kCell("le", "flatK", T.flatK)}
      />
      {optionalOpen && (
        <FieldRow
          label={T.flatKAxis}
          re={axisCell("re", "flatAxis", T.flatKAxis)}
          le={axisCell("le", "flatAxis", T.flatKAxis)}
        />
      )}
      <FieldRow
        label={T.steepK}
        re={kCell("re", "steepK", T.steepK)}
        le={kCell("le", "steepK", T.steepK)}
      />
      {optionalOpen && (
        <FieldRow
          label={T.steepKAxis}
          re={axisCell("re", "steepAxis", T.steepKAxis)}
          le={axisCell("le", "steepAxis", T.steepKAxis)}
        />
      )}
      <FieldRow
        label={T.hvid}
        re={hvidCell("re")}
        le={hvidCell("le")}
      />
      {optionalOpen && (
        <FieldRow
          label={T.eccentricity}
          re={eccentricityCell("re")}
          le={eccentricityCell("le")}
        />
      )}
      <div className="mt-1.5 flex justify-center">
        <button
          type="button"
          onClick={() => setShowOptional((v) => !v)}
          disabled={locked || hasOptionalData}
          aria-expanded={optionalOpen}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.05em] text-ink3 transition-colors hover:text-brand disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span aria-hidden className="font-mono text-[13px] leading-none">
            {optionalOpen ? "−" : "+"}
          </span>
          {optionalOpen ? T.hideOptionalFields : T.showOptionalFields}
        </button>
      </div>
      <FieldRow
        label={T.closestDiameter}
        re={diameterCell("re")}
        le={diameterCell("le")}
      />

      {!simple && (
        <div className="mt-3.5 overflow-hidden rounded-[10px] border border-line bg-tint">
          <div className="flex items-center gap-1.5 border-b border-hairline px-3 py-[7px]">
            <span aria-hidden className="h-[3px] w-3.5 rounded-sm bg-gold" />
            <h3 className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-ink3">
              {T.fittingCurveBasis}
            </h3>
          </div>
          <div className="divide-y divide-hairline">
            <BasisRow
              kLabel={T.averageK}
              lenses="BOC STD"
              re={avgKValue(re, result.re.avgKmm, result.re.avgKd, unit)}
              le={avgKValue(le, result.le.avgKmm, result.le.avgKd, unit)}
            />
            <BasisRow
              kLabel={T.flatK}
              lenses="BOC TD"
              re={flatKValue(re, result.re.flatKmm, result.re.flatKd, unit)}
              le={flatKValue(le, result.le.flatKmm, result.le.flatKd, unit)}
            />
          </div>
        </div>
      )}

      {unitMismatch ? (
        <div className="mt-3 rounded-lg border border-gold/40 bg-gold-soft px-3 py-2.5 text-center">
          <p className="text-[12px] font-semibold text-ink2">
            {T.unitMismatch(otherUnitLabel, currentUnitLabel)}
          </p>
          <button
            type="button"
            onClick={() => onAdoptUnit(otherUnit)}
            disabled={locked}
            className="mt-2 rounded-md bg-gold px-3 py-[5px] font-display text-[11px] font-bold text-white transition-[filter] hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {T.switchUnit(otherUnitLabel)}
          </button>
        </div>
      ) : !result.valid ? (
        <p
          role="alert"
          className="mt-3 rounded-lg border border-no-line bg-no-soft px-3 py-2 text-center text-[12px] font-semibold text-no"
        >
          {T.validation(unit === "mm" ? T.cmpLess : T.cmpGreater, invalidEyes)}
        </p>
      ) : null}
    </Panel>
  );
}
