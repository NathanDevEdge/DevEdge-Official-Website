// Markup vs margin maths. Pure functions so the tests cover every number the tool shows.
//
//   profit = sell - cost
//   markup = profit / cost   (how much you add on top of cost)
//   margin = profit / sell   (how much of the sale price you keep)

export type Mode = "markup" | "margin" | "sell";

export const GST_RATE = 0.1; // Australian GST

export interface PriceResult {
    cost: number;
    sell: number;
    profit: number;
    /** Percent, e.g. 50 for 50% */
    markupPct: number;
    /** Percent, e.g. 33.33 for 33.33% */
    marginPct: number;
    gst: number;
    sellIncGst: number;
}

/** Margin % that matches a markup % */
export const markupToMargin = (markupPct: number) => (markupPct / (100 + markupPct)) * 100;

/** Markup % that matches a margin % (margin must be under 100) */
export const marginToMarkup = (marginPct: number) => (marginPct / (100 - marginPct)) * 100;

/** Rounds to cents, avoiding binary floating point drift */
export const cents = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/**
 * Works out the full price breakdown from the cost and one other number.
 * `value` is the markup %, margin % or ex-GST sell price, depending on `mode`.
 * Returns an error message instead when the numbers can't work.
 */
export function calculate(cost: number, mode: Mode, value: number): PriceResult | { error: string } {
    if (!Number.isFinite(cost) || cost <= 0) return { error: "Enter what the item or job costs you, above zero." };
    if (!Number.isFinite(value)) {
        return { error: mode === "sell" ? "Enter the price you sell it for." : `Enter your ${mode} as a percentage.` };
    }

    let sell: number;
    if (mode === "markup") {
        if (value < 0) return { error: "Markup can't be negative. Use 0 to sell at cost." };
        sell = cost * (1 + value / 100);
    } else if (mode === "margin") {
        if (value < 0) return { error: "Margin can't be negative. Use 0 to sell at cost." };
        if (value >= 100) return { error: "Margin has to be under 100%. At 100% the item would have to cost nothing." };
        sell = cost / (1 - value / 100);
    } else {
        if (value <= 0) return { error: "Enter a sell price above zero." };
        sell = value;
    }

    const profit = sell - cost;
    return {
        cost,
        sell,
        profit,
        markupPct: (profit / cost) * 100,
        marginPct: (profit / sell) * 100,
        gst: sell * GST_RATE,
        sellIncGst: sell * (1 + GST_RATE),
    };
}

/** Common markups and the margin each one gives, for the quick-reference table */
export const QUICK_MARKUPS = [10, 15, 20, 25, 30, 40, 50, 60, 75, 100, 150, 200];
