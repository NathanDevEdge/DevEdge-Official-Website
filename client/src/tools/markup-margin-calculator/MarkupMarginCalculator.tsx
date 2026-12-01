import { useId, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { QUICK_MARKUPS, calculate, markupToMargin, type Mode } from "./calc";

// The tool UI only: no page chrome, so the same component runs on /tools/markup-margin-calculator
// and inside the /embed iframe. Theme tokens only (no hex), so the embed's light/dark and
// accent colour options restyle it.

const money = (n: number) =>
    `${n < 0 ? "-" : ""}$${Math.abs(n).toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const pct = (n: number) => `${n.toLocaleString("en-AU", { maximumFractionDigits: 1 })}%`;
const num = (s: string) => (s.trim() === "" ? NaN : Number(s.replace(/[$,%\s]/g, "")));

const MODES: { value: Mode; label: string }[] = [
    { value: "markup", label: "My markup" },
    { value: "margin", label: "My margin" },
    { value: "sell", label: "My sell price" },
];

function Field({
    label,
    hint,
    prefix,
    suffix,
    value,
    onChange,
}: {
    label: string;
    hint?: string;
    prefix?: string;
    suffix?: string;
    value: string;
    onChange: (v: string) => void;
}) {
    const id = useId();
    return (
        <div>
            <label htmlFor={id} className="block text-[14px] font-semibold text-foreground">
                {label}
            </label>
            {hint && <p className="text-[12.5px] leading-snug text-muted-foreground mt-0.5">{hint}</p>}
            <div className="mt-2 flex items-stretch border border-border bg-card focus-within:border-primary transition-colors">
                {prefix && <span className="px-3 flex items-center font-mono text-[13px] text-muted-foreground border-r border-border">{prefix}</span>}
                <input
                    id={id}
                    type="number"
                    inputMode="decimal"
                    step="any"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full min-w-0 bg-transparent px-3 h-12 text-[18px] text-foreground outline-none tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                {suffix && <span className="px-3 flex items-center font-mono text-[13px] text-muted-foreground border-l border-border">{suffix}</span>}
            </div>
        </div>
    );
}

function Stat({ label, value, detail }: { label: string; value: string; detail?: string }) {
    return (
        <div className="bg-card p-4">
            <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-muted-foreground">{label}</div>
            <div className="mt-1.5 font-display font-black text-[28px] leading-none tracking-tight text-foreground tabular-nums">{value}</div>
            {detail && <div className="mt-1.5 text-[12.5px] leading-snug text-muted-foreground">{detail}</div>}
        </div>
    );
}

export default function MarkupMarginCalculator({ embedded }: { embedded: boolean }) {
    const [mode, setMode] = useState<Mode>("markup");
    const [cost, setCost] = useState("100");
    const [values, setValues] = useState<Record<Mode, string>>({ markup: "50", margin: "30", sell: "150" });

    const result = useMemo(() => calculate(num(cost), mode, num(values[mode])), [cost, mode, values]);
    const ok = "error" in result ? null : result;
    const currentMarkup = ok ? Math.round(ok.markupPct * 10) / 10 : null;

    const valueField =
        mode === "markup"
            ? { label: "Markup", hint: "How much you add on top of cost.", suffix: "%" }
            : mode === "margin"
              ? { label: "Margin you want", hint: "How much of the sale price you keep.", suffix: "%" }
              : { label: "Sell price (ex GST)", hint: "What the customer pays, before GST.", prefix: "$" };

    return (
        <div className={cn("grid gap-6 lg:gap-8 text-foreground", embedded ? "p-4 sm:p-5 md:grid-cols-2" : "p-5 md:p-8 lg:grid-cols-[1fr_1.05fr]")}>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()} aria-label="Price details">
                <div role="radiogroup" aria-label="What do you know?">
                    <span className="block text-[14px] font-semibold text-foreground">What do you already know?</span>
                    <div className="mt-2 grid grid-cols-3 border border-border">
                        {MODES.map((m) => (
                            <button
                                key={m.value}
                                type="button"
                                role="radio"
                                aria-checked={mode === m.value}
                                onClick={() => setMode(m.value)}
                                className={cn(
                                    "h-11 px-2 text-[13.5px] font-semibold transition-colors border-r last:border-0 border-border",
                                    mode === m.value ? "bg-primary text-primary-foreground" : "bg-card text-foreground hover:bg-secondary",
                                )}
                            >
                                {m.label}
                            </button>
                        ))}
                    </div>
                </div>

                <Field label="Your cost (ex GST)" hint="What the item, material or job costs you." prefix="$" value={cost} onChange={setCost} />
                <Field
                    key={mode}
                    {...valueField}
                    value={values[mode]}
                    onChange={(v) => setValues((s) => ({ ...s, [mode]: v }))}
                />

            </form>

            <div className={cn(embedded ? "md:col-start-2 md:row-start-1 md:row-span-2" : "lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-24 self-start")} aria-live="polite">
                <div className="border border-border bg-secondary">
                    <div className="px-5 pt-5 pb-3">
                        <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-primary">Your price</span>
                    </div>
                    {!ok ? (
                        <p className="px-5 pb-6 text-[15px] text-muted-foreground">{"error" in result && result.error}</p>
                    ) : (
                        <>
                            <div className="mx-5 bg-card p-5">
                                <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-muted-foreground">Sell price (ex GST)</div>
                                <div className="mt-2 font-display font-black leading-none tracking-tight tabular-nums" style={{ fontSize: "clamp(44px, 6vw, 60px)" }}>
                                    {money(ok.sell)}
                                </div>
                                <div className="mt-2 text-[14px] text-muted-foreground">
                                    {money(ok.sellIncGst)} including {money(ok.gst)} GST
                                </div>
                            </div>
                            <div className="m-5 mt-px grid grid-cols-3 gap-px bg-border border-x border-b border-border">
                                <Stat label="Profit" value={money(ok.profit)} detail="per sale, ex GST" />
                                <Stat label="Markup" value={pct(ok.markupPct)} detail="on top of cost" />
                                <Stat label="Margin" value={pct(ok.marginPct)} detail="of the sale price" />
                            </div>
                            <p className="px-5 pb-5 text-[14px] leading-relaxed text-foreground/85">
                                {ok.profit < 0 ? (
                                    <>
                                        At this price you <strong>lose {money(-ok.profit)}</strong> on every sale.
                                    </>
                                ) : (
                                    <>
                                        A <strong>{pct(ok.markupPct)} markup</strong> is the same as a <strong>{pct(ok.marginPct)} margin</strong>. Of every{" "}
                                        {money(ok.sell)} you charge (ex GST), {money(ok.cost)} covers the cost and {money(ok.profit)} is gross profit.
                                    </>
                                )}
                            </p>
                        </>
                    )}
                </div>
                <p className="mt-3 text-[12.5px] leading-snug text-muted-foreground">
                    Works from the numbers you enter. GST at 10%. Gross profit only: it doesn't include overheads like wages, rent or fuel.
                </p>
            </div>
            <div className={embedded ? "md:col-start-1" : "lg:col-start-1"}>
                    <span className="block text-[14px] font-semibold text-foreground">Markup to margin, at a glance</span>
                    <div className="mt-2 border border-border bg-card overflow-x-auto">
                        <table className="w-full text-[13.5px] tabular-nums">
                            <thead className="bg-secondary">
                                <tr className="text-left font-mono text-[10.5px] tracking-[0.14em] uppercase text-muted-foreground">
                                    <th className="px-3 py-2 font-normal">Markup</th>
                                    <th className="px-3 py-2 font-normal">Margin</th>
                                    <th className="px-3 py-2 font-normal">$100 cost sells for</th>
                                </tr>
                            </thead>
                            <tbody>
                                {QUICK_MARKUPS.map((m) => (
                                    <tr key={m} className={cn("border-t border-border", currentMarkup === m && "bg-primary/10 font-semibold")}>
                                        <td className="px-3 py-1.5">{m}%</td>
                                        <td className="px-3 py-1.5">{pct(markupToMargin(m))}</td>
                                        <td className="px-3 py-1.5">{money(100 + m)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
        </div>
    );
}
