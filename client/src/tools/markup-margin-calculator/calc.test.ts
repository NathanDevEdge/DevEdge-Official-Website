import { describe, expect, it } from "vitest";
import { calculate, cents, marginToMarkup, markupToMargin } from "./calc";

const ok = (r: ReturnType<typeof calculate>) => {
    if ("error" in r) throw new Error(r.error);
    return r;
};

describe("markup vs margin calculator", () => {
    it("adds a 50% markup to $100", () => {
        const r = ok(calculate(100, "markup", 50));
        expect(r.sell).toBe(150);
        expect(r.profit).toBe(50);
        expect(cents(r.marginPct)).toBe(33.33);
        expect(cents(r.gst)).toBe(15);
        expect(cents(r.sellIncGst)).toBe(165);
    });

    it("prices for a 50% margin on $100", () => {
        const r = ok(calculate(100, "margin", 50));
        expect(cents(r.sell)).toBe(200);
        expect(cents(r.markupPct)).toBe(100);
    });

    it("works backwards from a sell price", () => {
        const r = ok(calculate(80, "sell", 100));
        expect(r.profit).toBe(20);
        expect(cents(r.markupPct)).toBe(25);
        expect(cents(r.marginPct)).toBe(20);
    });

    it("converts between markup and margin", () => {
        expect(markupToMargin(25)).toBe(20);
        expect(marginToMarkup(20)).toBe(25);
        expect(markupToMargin(100)).toBe(50);
        expect(cents(marginToMarkup(30))).toBe(42.86);
    });

    it("rejects numbers that can't work", () => {
        expect(calculate(0, "markup", 20)).toHaveProperty("error");
        expect(calculate(100, "margin", 100)).toHaveProperty("error");
        expect(calculate(100, "margin", -5)).toHaveProperty("error");
        expect(calculate(100, "sell", 0)).toHaveProperty("error");
        expect(calculate(100, "markup", NaN)).toHaveProperty("error");
    });

    it("shows a loss as negative markup and margin", () => {
        const r = ok(calculate(100, "sell", 80));
        expect(r.profit).toBe(-20);
        expect(r.markupPct).toBe(-20);
        expect(r.marginPct).toBe(-25);
    });
});
